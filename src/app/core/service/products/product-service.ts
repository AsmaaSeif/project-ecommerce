import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from './../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
 constructor(private HttpClient:HttpClient){

 }
 getAllProducts(): Observable<any>{
   return this.HttpClient.get(`${environment.baseUrl}products`)
 }
 getProductDetails(id:string|null): Observable<any>{
   return this.HttpClient.get(`${environment.baseUrl}products/${id}`)
 }
}
