import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { AppConstants } from '../app.constants';
import { UserService } from '../services/user.service';
import { LoginService } from '../services/login.service';
import { environment } from '../../environments/environment';


@Component({
	selector: 'app-signup',
	templateUrl: './signup.component.html'
})

export class SignupComponent implements OnInit {

	userObj: any = {};
	emailPattern: any = AppConstants.emailPattern;
	phonePattern: any = AppConstants.phonePattern;

	file: any = {};
	imageBlob: any;

	isSaving: boolean = false;

	constructor(
		private router: Router,
		private userService: UserService,
		private loginService: LoginService,
		private toastr: ToastrService
	) {
		this.userObj.terms_and_condition = true;
	}

	ngOnInit(): void {
	}

	onSubmit() {
		this.isSaving = true;
		this.userService.create(this.userObj, this.file).subscribe(res => {
			this.toastr.success('User created', 'User!');
			this.isSaving = false;
			this.loginService.login({
				username: this.userObj.username,
				password: this.userObj.password,
				grant_type: environment.grantType,
				client_id: environment.keycloakClientId,
				client_secret: environment.keycloakClientSecret,
				realm: environment.keycloakRealm,
				scope: environment.scope
			}).then(() => {
				if (this.router.url === '/signup') {
					this.router.navigate(['/dashboard']);
					this.toastr.success('Login success', 'User!');
				}
			}).catch(() => {
				this.toastr.error('User login failed', 'User!')
			});
		}, error => {
			this.isSaving = false;
			this.toastr.error('User creation failed', 'User!');
		});
	}


	onFileSelected(event: any) {
		if (event.target.value) {
			this.file = event.target.files[0];
			const reader = new FileReader();
			reader.readAsDataURL(this.file);

			reader.onload = () => {
				const img = new Image();
				img.src = reader.result as string;
				this.imageBlob  = img.src;
			};
		}
	}

	removeFile(event: any) {
		this.imageBlob = null;
		this.file = null;
		this.userObj.image = null;
		event.target.value = null;	
	}

}
