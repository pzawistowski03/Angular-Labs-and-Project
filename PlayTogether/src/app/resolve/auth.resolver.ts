import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { select, Store } from '@ngrx/store';
import * as AuthActions from '../store/auth/auth.actions';
import { UserCredentials } from '../features/dto/auth.model';
import { selectUser } from '../store/auth/auth.selector';
import { catchError, map, of, take } from 'rxjs';
import { AppState } from '../store/auth';
export const authResolver: ResolveFn<UserCredentials | null> = () => {
  // zaktualizuj auth.resolver, że jak token jest nieważny, ogólnie jak jest nicht gut to żeby usuwało token i wywalało do strony głównej
  const store = inject(Store<AppState>);
  store.dispatch(AuthActions.getUser());

  return store.pipe(
    select(selectUser),
    take(1),
    map((user) => {
      if (user) {
        return user;
      }

      return null;
    }),
    catchError(() => {
      return of(null);
    })
  );
};
