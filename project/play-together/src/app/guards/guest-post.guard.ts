import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '../store/auth';
import { inject } from '@angular/core';
import { filter, map, Observable, of, switchMap, take, tap } from 'rxjs';
import { selectUser } from '../store/auth/auth.selector';

import * as AuthActions from '../store/auth/auth.actions';
import { UserCredentials } from '../features/dto/auth.model';
import { loadSelectedPost } from './load-selected-post';

export const guestPostGuard: CanActivateFn = (
  route
): Observable<boolean | UrlTree> => {
  const router = inject(Router);
  const store = inject(Store<AppState>);
  const toPosts = router.createUrlTree(['/posts']);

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

  return loadSelectedPost(store, route.paramMap.get('postId')).pipe(
    switchMap((post) => {
      if (!post) {
        return of(toPosts);
      }

      return getUser().pipe(
        map((user) => post.ownerUsername === user?.username || toPosts)
      );
    })
  );
};
