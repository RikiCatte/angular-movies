import {HttpInterceptorFn} from '@angular/common/http';

// Allega il token salvato al login a tutte le richieste verso l'API.
// Il backend usa TokenAuthentication: senza header Authorization
// request.user è AnonymousUser e la creazione di un film fallisce.
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');

  if (!token) {
    return next(req);
  }

  return next(
    req.clone({
      setHeaders: {Authorization: `Token ${token}`},
    }),
  );
};
