import { Component, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { Principal } from '../../shared/auth/principal.service';


@Component({
	selector: 'app-top-header',
	templateUrl: './top-header.component.html'
})

export class TopHeaderComponent implements OnInit {

	account: any = {};

	constructor(
		private principal: Principal,
		private router: Router
	) { }

	ngOnInit() {
		this.principal.identity().then((account) => {
			this.account = account;
			this.account.full_name = this.account.name;
		});
	}

	logout() {
		localStorage.clear();
		this.router.navigate(['/login']);
	}

}
