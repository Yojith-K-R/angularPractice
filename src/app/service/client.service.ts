import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  http=inject(HttpClient)
  constructor() { }

  baseUrl=environment.API_URL

  getAllObjects():Observable<Product[]>{

    return this.http.get<Product[]>(environment.API_URL)
  }
  postProduct(req:Product):Observable<Product>{
    return this.http.post<Product>(environment.API_URL,req)
  }


}
