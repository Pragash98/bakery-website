import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
	selector: 'app-forgot-pwd',
	templateUrl: './forgot-pwd.component.html'
})

export class ForgotPwdComponent implements OnInit {

	constructor(
			private router: Router, 
		) {
	}

	ngOnInit(): void {
	}

}