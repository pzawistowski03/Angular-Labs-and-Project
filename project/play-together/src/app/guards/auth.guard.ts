import { CanActivateChildFn, CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectUser } from '../store/auth/auth.selector';
import { catchError, filter, Observable, of, switchMap, take, tap } from 'rxjs';
import { AppState } from '../store/auth';
import { UserCredentials } from '../features/dto/auth.model';
import * as AuthActions from '../store/auth/auth.actions';
export const authGuard: CanActivateFn & CanActivateChildFn = () => {
  const store = inject(Store<AppState>);
  // Load the current user (if not yet in the store) before letting the route activate
  function getUser(): Observable<UserCredentials | null> {
    return store.select(selectUser).pipe(
      tap((user) => {
        if (!user) {
          store.dispatch(AuthActions.getUser());
        }
      }),
      filter((data) => !!data),
      take(1)
    );
  }

  return getUser().pipe(
    switchMap(() => {
      return of(true);
    }),
    catchError(() => {
      return of(false);
    })
  );
};
