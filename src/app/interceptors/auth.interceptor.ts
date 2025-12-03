import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  const apiUrl = environment.apiUrl;

  // 💥 Solo interceptamos si es una llamada a nuestro backend
  const isApiRequest = req.url.startsWith(apiUrl);

  // 💥 No agregar token a ninguna ruta que empiece con /auth/
  const isAuthRequest = req.url.includes('/auth/');

  if (token && isApiRequest && !isAuthRequest) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(cloned);
  }

  return next(req);
};
