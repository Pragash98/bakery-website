import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from "rxjs";
import { map } from 'rxjs/operators';

import { environment } from '../../../environments/environment';

@Injectable()
export class AuthServerProvider {

	constructor(
		private http: HttpClient
	) { }

	getToken() {
		return localStorage.getItem('access_token');
	}

	login(credentials: any): Observable<any> {
		return this.http.post(environment.resourceUrl + '/user/login_user', credentials, { observe: 'response' })
			.pipe(
				map((resp: any) => {
					const jwt = resp.body.toeken;
					this.storeAuthenticationToken(jwt);
					const refresh_token = resp.body.refresh_token;
					this.storeAuthenticationTokenLogin(refresh_token);
					return jwt;
				})
			);
	}

	refreshToken(): Observable<any> {
		const data = {
			username: localStorage.getItem('username'),
			refresh_token: localStorage.getItem('refresh_token')
		};
		return this.http.post(environment.resourceUrl + '/auth/refresh-token', data, { observe: 'response' })
			.pipe(
				map((resp: any) => {
					const jwt = resp.body.access_token;
					this.storeAuthenticationToken(jwt);
					return jwt;
				})
			);
	}

	logout(): Observable<any> {
		const data = {
			username: localStorage.getItem('username'),
			refresh_token: localStorage.getItem('refresh_token')
		};
		return this.http.post(environment.resourceUrl + '/auth/logout', data, { observe: 'response', responseType: 'text' })
			.pipe(
				map((resp: any) => {
					this.refreshToken();
					localStorage.clear();
					return resp;
				})
			);
	}

	storeAuthenticationUsername(username: any) {
		localStorage.setItem("username", username);
	}

	storeAuthenticationToken(jwt: any) {
		localStorage.setItem("access_token", jwt);
	}

	storeAuthenticationTokenLogin(jwt: any) {
		localStorage.setItem("refresh_token", jwt);
	}
}