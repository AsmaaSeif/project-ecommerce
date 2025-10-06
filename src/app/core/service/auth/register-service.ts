import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {
  private http = inject(HttpClient);
  sendRequestForm(payload:object):Observable<any>{

  return this.http.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`,payload)
    
  }
}
