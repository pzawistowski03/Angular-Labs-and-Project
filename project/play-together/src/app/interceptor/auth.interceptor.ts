import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { catchError, switchMap, take, throwError } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { AppState } from '../store/auth';
import * as AuthActions from '../store/auth/auth.actions';
import { selectToken } from '../store/auth/auth.selector';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const store = inject(Store<AppState>);
  const apiBaseUrl = inject(API_BASE_URL);

  if (!req.url.startsWith(apiBaseUrl)) {
    return next(req);
  }

  return store.select(selectToken).pipe(
    take(1),
    switchMap((token) => {
      if (!token) {
        return next(req);
      }

      return next(
        req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      ).pipe(
        catchError((error: unknown) => {
          if (error instanceof HttpErrorResponse && error.status === 401) {
            store.dispatch(AuthActions.sessionExpired());
          }

          return throwError(() => error);
        })
      );
    })
  );
};
