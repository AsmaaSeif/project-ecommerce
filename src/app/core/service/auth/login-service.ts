import { Inject, Injectable, PLATFORM_ID, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs'
import { environment } from '../../../../environments/environment.development';
import jwtDecode, { JwtPayload } from 'jwt-decode';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';


@Injectable({
  providedIn: 'root'
})
export class LoginService {
  UserData:BehaviorSubject<null | JwtPayload>= new BehaviorSubject<null | JwtPayload>(null);
  constructor(private http:HttpClient, @Inject(PLATFORM_ID) private platformId: object, private router:Router){
    if(isPlatformBrowser(this.platformId)){
      if(localStorage.getItem('token')){
        this.decodedUserData();
      }
    }
  }
    ;
  sendForm(payload:object):Observable<any>{

  return this.http.post(`https://ecommerce.routemisr.com/api/v1/auth/signin`,payload)
    
  }
   decodedUserData(){
   const token =localStorage.getItem('token')!;
   const decoded = jwtDecode(token);
    console.log(decoded)
    this.UserData.next(decoded as JwtPayload);
 }

 logOut(){
  //remove token
  localStorage.removeItem('token')
  //user data > null
   this.UserData.next(null)
  //navigate to login
  this.router.navigate(['/login'])
 }
}
