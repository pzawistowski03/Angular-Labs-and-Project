import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '../store/auth';
import { inject } from '@angular/core';
import { selectSelectedPost } from '../store/post/post.selector';
import { catchError, filter, Observable, of, switchMap, take, tap } from 'rxjs';
import { selectUser } from '../store/auth/auth.selector';

import * as PostActions from '../store/post/post.actions';
import * as AuthActions from '../store/auth/auth.actions';
import { Post } from '../features/dto/post.model';
import { UserCredentials } from '../features/dto/auth.model';
// https://levelup.gitconnected.com/ngrx-and-angular-route-guards-a3fc3d5255f8
// https://chrissloan.info/2019/01/05/Guarding-for-data-with-NGRX/
export const guestPostGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const store = inject(Store<AppState>);
  const id = route.paramMap.get('postId');

  function getPost(): Observable<Post | null> {
    return store.select(selectSelectedPost).pipe(
      tap((post) => {
        if (!post && id) {
          store.dispatch(PostActions.loadPost({ id }));
        }
      }),
      filter((data) => !!data),
      take(1)
    );
  }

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

  return getPost().pipe(
    switchMap((post) =>
      getUser().pipe(
        switchMap((user) => {
          if (post?.ownerUsername === user?.username) {
            return of(true);
          }
          router.navigate(['/posts']);

          return of(false);
        }),
        catchError(() => of(false))
      )
    ),
    catchError(() => of(false))
  );

  // nie rozumiem tego, za duże problemy z tym są
  // wróc do tego by omówić to z Panią. Jakby totalnie bez sesnu sie wydaje, że guard wykonuej sie przed resolverem
};
