import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { MainComponent } from './layouts/main/main.component';

import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { ForgotPwdComponent } from './forgot-pwd/forgot-pwd.component';

import { ErrorComponent } from './layouts/error/error.component';
import { ForbiddenComponent } from './layouts/forbidden/forbidden.component';

import { UserRouteAccessService } from './shared/auth/user-route-access-service';

const routes: Routes = [{
	path: '',
	component: MainComponent,
	canActivate: [ UserRouteAccessService ],
	children: [{ 
		path: '', 
		redirectTo: '/dashboard', 
		pathMatch: 'full' 
	}, {
		path: 'dashboard',
		loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule)
	}, {
		path: 'profile',
		loadChildren: () => import('./profile/profile.module').then(m => m.ProfileModule)
	}]
}, {
	path: 'login',
	component: LoginComponent
}, {
	path: 'signup',
	component: SignupComponent
}, {
	path: 'forgot-pwd',
	component: ForgotPwdComponent
}, {
	path: 'error',
	component: ErrorComponent
}, {
	path: 'forbidden',
	component: ForbiddenComponent
}, {
	path: '**',
	redirectTo: '/dashboard', 
	pathMatch: 'full'
}];

@NgModule({
	imports: [RouterModule.forRoot(routes)],
  	exports: [RouterModule]
})

export class AppRoutingModule { }
