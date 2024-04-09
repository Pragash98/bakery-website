import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable()
export class ProductService {

	constructor(
        private http: HttpClient

	) { }

    public getAllProduct(): Observable<any> {
		return this.http.get(environment.resourceUrl + '/product/view_product');
	}
}