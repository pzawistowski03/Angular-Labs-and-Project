import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectToken } from '../store/auth/auth.selector';
import { switchMap, take } from 'rxjs';
import { AppState } from '../store/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const store = inject(Store<AppState>);

  // nie do konca rozumiem zastosowanie interceptora, skoro mam guarda, ktory potrzebuje cos pobrac do sprawdzenia, to potem w interceptorze pobieram to drugi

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

      return next(req);
    })
  );
};
