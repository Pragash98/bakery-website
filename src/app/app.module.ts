import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';

import { ToastrModule } from 'ngx-toastr';


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { ForgotPwdComponent } from './forgot-pwd/forgot-pwd.component';

import { MainComponent } from './layouts/main/main.component';
import { TopHeaderComponent } from './layouts/top-header/top-header.component'
import { FooterComponent } from './layouts/footer/footer.component';
import { NavbarComponent } from './layouts/navbar/navbar.component';

import { ErrorComponent } from './layouts/error/error.component';
import { ForbiddenComponent } from './layouts/forbidden/forbidden.component';

import { SharedModule } from './shared/shared.module';

import { AuthInterceptor } from './shared/interceptor/auth.interceptor';

import { LoginService } from './services/login.service';
import { UserService } from './services/user.service';
import { ProductService } from './services/product.service';

import { MustMatchDirective } from './shared/directives/must-match.directive';

@NgModule({
	declarations: [
		AppComponent,
		MainComponent,
		TopHeaderComponent,
		FooterComponent,
		NavbarComponent,
		ErrorComponent,
		ForbiddenComponent,
		LoginComponent,
		SignupComponent,
		ForgotPwdComponent,
		MustMatchDirective
	],
	imports: [
		BrowserModule,
		BrowserAnimationsModule,
		FormsModule,
		AppRoutingModule,
		SharedModule,
		ToastrModule.forRoot({
			timeOut: 5000,
			positionClass: 'toast-top-right',
			preventDuplicates: true,
			closeButton: true,
			progressBar: true
		})
	],
	providers: [
		{
			provide: HTTP_INTERCEPTORS,
			useClass: AuthInterceptor,
			multi: true
		},
		LoginService,
		UserService,
		ProductService
	],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	bootstrap: [AppComponent]
})

export class AppModule { }
