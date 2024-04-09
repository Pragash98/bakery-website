import { Injectable } from "@angular/core";
import { HttpEvent, HttpInterceptor, HttpHandler, HttpRequest, HttpErrorResponse } from "@angular/common/http";
import { throwError, Observable, BehaviorSubject, of, finalize } from "rxjs";
import { catchError, filter, take, switchMap } from "rxjs/operators";
import { AuthServerProvider } from "../auth/auth-jwt.service";


@Injectable()
export class AuthInterceptor implements HttpInterceptor {

	private refreshTokenInProgress = false;
	// Refresh Token Subject tracks the current token, or is null if no token is currently
	// available (e.g. refresh pending).
	private refreshTokenSubject: BehaviorSubject<any> = new BehaviorSubject<any>(null);

	constructor(
		public auth: AuthServerProvider
	) { }

	intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

		request = this.addAuthenticationToken(request);

		return next.handle(request).pipe(catchError((error: HttpErrorResponse) => {

			if (request.url.includes("login") || request.url.includes("refresh-token")) {
				return throwError(error);
			}

			if (error.status !== 401) {
				return throwError(error);
			}

			if (this.refreshTokenInProgress) {
				return this.refreshTokenSubject.pipe(
					filter(result => result !== null),
					take(1),
					switchMap(() => next.handle(this.addAuthenticationToken(request)))
				);
			} else {
				this.refreshTokenInProgress = true;

				this.refreshTokenSubject.next(null);

				return this.auth.refreshToken().pipe(
					switchMap((token: any) => {
						//When the call to refreshToken completes we reset the refreshTokenInProgress to false
						// for the next time the token needs to be refreshed
						this.refreshTokenInProgress = false;
						this.refreshTokenSubject.next(token);

						return next.handle(this.addAuthenticationToken(request));
					}),
					// When the call to refreshToken completes we reset the refreshTokenInProgress to false
		            // for the next time the token needs to be refreshed
		            finalize(() => (this.refreshTokenInProgress = false)),
		            catchError((err: any) => {
		            	this.refreshTokenInProgress = false;

						this.auth.logout();
						return throwError(error);
		            })
				);
			}
		}))as Observable<HttpEvent<any>>;
	}

	addAuthenticationToken(request: any) {
		// Get access token from Local Storage
		const accessToken = this.auth.getToken();

		// If access token is null this means that user is not logged in
		// And we return the original request
		if (!accessToken) {
			return request;
		}

		// We clone the request, because the original request is immutable
		return request.clone({
			withCredentials: true,
			setHeaders: {
				Authorization:accessToken
			}
		});
	}
}
