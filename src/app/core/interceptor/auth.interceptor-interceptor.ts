import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    // console.log('🟢 Interceptor triggered');

    if (token) {
      const clonedReq = req.clone({
        setHeaders: {
          token: token,
        },
      });
      console.log('🔑 Header sent:', clonedReq.headers);
      return next(clonedReq);
    }
  }

  return next(req);
};
