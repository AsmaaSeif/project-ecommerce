import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';
import { IPassword, IResetCode, IResetPassword } from '../../../interface/password/ipassword';

@Injectable({
  providedIn: 'root'
})
export class ResetPasswordService {
  constructor(private  http:HttpClient){}

   
   forgetPassword(Payload:IResetPassword):Observable<any>{
      return this.http.post(`${environment.baseUrl}auth/forgotPasswords`,Payload)
   }


   resetCode(Payload:IResetCode):Observable<any>{
      return this.http.post(`${environment.baseUrl}auth/verifyResetCode`,Payload)
   }


   resetPassword(Payload:IPassword):Observable<any>{
      return this.http.put(`${environment.baseUrl}auth/resetPassword`,Payload)
   }
  
}
