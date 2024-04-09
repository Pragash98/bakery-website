import { NgModule } from '@angular/core';
import { SharedCommonModule } from './shared-common.module';

import { UserRouteAccessService } from './auth/user-route-access-service';

import { Principal } from './auth/principal.service';

import { AccountService } from './auth/account.service';

import { AuthServerProvider } from './auth/auth-jwt.service';

@NgModule({
	imports: [
		SharedCommonModule
	],
	providers: [
		Principal,
		AccountService,
		AuthServerProvider,
		UserRouteAccessService
	],
	exports: [
		SharedCommonModule
	],
	declarations: []
})

export class SharedModule { }