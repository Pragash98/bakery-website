import { Component, OnInit } from '@angular/core';
import * as $ from 'jquery';

@Component({
	selector: 'app-navbar',
	templateUrl: './navbar.component.html'
})

export class NavbarComponent implements OnInit {

	constructor() { }

	ngOnInit() {
		$.getScript('assets/js/app.js');
	}

	menuExpandColapse(): void {
		let element = document.getElementById("sidebarExpand");
		let ele = document.getElementById("mainTheme");
		if (element.classList.contains('sidebar-main-resized') || element.classList.contains('sidebar-mobile-expanded')) {
			ele.classList.remove("adjecent_content");
		} else {
			ele.classList.add("adjecent_content");
		}
	}

}
