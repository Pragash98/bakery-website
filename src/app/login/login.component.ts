import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { LoginService } from '../services/login.service';
import { environment } from '../../environments/environment';

@Component({
	selector: 'app-login',
	templateUrl: './login.component.html'
})

export class LoginComponent implements OnInit {

	email: string = "";
	password: string = "";
	authenticationError: boolean = false;

	constructor(
			private router: Router,
			private loginService: LoginService,
			private toastr: ToastrService
		) {
	}

	ngOnInit(): void {
	}

	login() {
		this.authenticationError = false;
		this.loginService.login({
			username: this.email,
			password: this.password,
			grant_type: environment.grantType,
			client_id: environment.keycloakClientId,
			client_secret: environment.keycloakClientSecret,
			realm: environment.keycloakRealm,
			scope: environment.scope
		}).then(() => {
			this.authenticationError = false;
			if (this.router.url === '/login') {
				this.router.navigate(['/dashboard']);
				this.toastr.success('Login success', 'User!');
			}
		}).catch(() => {
			this.authenticationError = true;
		});

	}

}
