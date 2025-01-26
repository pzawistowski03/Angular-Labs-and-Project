import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectToken } from '../store/auth/auth.selector';
import { catchError, of, switchMap, take, tap } from 'rxjs';
import { AppState } from '../store/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const store = inject(Store<AppState>);

  return store.select(selectToken).pipe(
    take(1),
    switchMap((token) => {
      if (token) {
        req = req.clone({
          setHeaders: {
            Authorization: `Bearer ${token}`,
          },
        });
      }

      // tymczasowe
      // console.log('Wysłane zapytanie z nagłówkiem:', req);

      return next(req).pipe(
        tap((response) => {
          // console.log('Odpowiedź serwera:', response);
        }),
        catchError((error) => {
          // console.error('Błąd zapytania:', error);

          return of(error);
        })
      );
    })
  );
};
