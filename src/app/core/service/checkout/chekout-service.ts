import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { LocalStorageService } from './../LocalStorageService/local-storage-service';

@Injectable({
  providedIn: 'root'
})
export class ChekoutService {
  constructor(private http: HttpClient, private _LocalStorageService: LocalStorageService) {}

  CheckoutSession(shippingAddress: any, cartId: string | null): Observable<any> {
  return this.http.post(
    `${environment.baseUrl}orders/checkout-session/${cartId}?url=http://localhost:4200`,
    { shippingAddress }
  );
}
}
