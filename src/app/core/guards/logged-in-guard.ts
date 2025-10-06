import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from './../service/auth/login-service';

export const loggedInGuard: CanActivateFn = (route, state) => {
   const auth = inject(LoginService)
  const router = inject(Router)
  if(auth.UserData.getValue()!==null){
    return  router.parseUrl('/home');

  }else{
    return true 
  }

  return true;
};
