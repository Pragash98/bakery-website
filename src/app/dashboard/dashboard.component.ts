import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Component({
	selector: 'app-dashboard',
	templateUrl: './dashboard.component.html'
})

export class DashboardComponent implements OnInit {
	products :any;

	constructor(
		private productService: ProductService,
		private http: HttpClient,
		private toastr:ToastrService
	) {}

	ngOnInit() {
		this.getAllProducts();
	}
	getAllProducts() {
		this.productService.getAllProduct().subscribe({
			next: (res) =>{
				this.products = res;				
			},
			error: (err) => {
				this.toastr.error(err.error.message, 'Error');
			}
		})
	}
	
}
