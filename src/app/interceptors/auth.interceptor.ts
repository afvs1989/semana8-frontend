import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

/**
 * Agrega el header Authorization: Bearer <token> a las peticiones protegidas.
 * Las rutas públicas (login y /personas/publicas) se omiten.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.token;

  const esPublica =
    req.url.includes('/auth/login') || req.url.includes('/personas/publicas');

  if (token && !esPublica) {
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    });
  }

  return next(req);
};
