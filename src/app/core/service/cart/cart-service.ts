import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from './../../../../environments/environment.development';
import { LocalStorageService } from '../LocalStorageService/local-storage-service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cartNumber: BehaviorSubject<number> = new BehaviorSubject<number>(0);

  constructor(private http: HttpClient, private _LocalStorage: LocalStorageService) {
    this.getCartProducts().subscribe({
      next: (res) => {
        this.cartNumber.next(res.numOfCartItems);
      }
    });
  }

  addProductToCart(ProductId: string): Observable<any> {
    return this.http.post(`${environment.baseUrl}cart`, {
      productId: ProductId
    });
  }

  getCartProducts(): Observable<any> {
    return this.http.get(`${environment.baseUrl}cart`,{
      headers:{token:this._LocalStorage.get('token')||''}
    });
  }

  updateProducts(count: number, ProductId: string): Observable<any> {
    return this.http.put(`${environment.baseUrl}cart/${ProductId}`, {
      count: count 
    }, {
      headers: {
        token: this._LocalStorage.get('token') || ''
      }
    });
  }

  deleteProductCart(ProductId: string): Observable<any> {
    return this.http.delete(`${environment.baseUrl}cart/${ProductId}`, {
      headers: {
        token: this._LocalStorage.get('token') || ''
      }
    });
  }

  clearCart(): Observable<any> {
    return this.http.delete(`${environment.baseUrl}cart`, {
      headers: {
        token: this._LocalStorage.get('token') || ''
      }
    });
  }
}
