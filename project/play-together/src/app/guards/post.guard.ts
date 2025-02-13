import { CanActivateFn, Router } from '@angular/router';
import { catchError, filter, Observable, of, switchMap, take, tap } from 'rxjs';
import { Post } from '../features/dto/post.model';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../store/auth';
import { selectSelectedPost } from '../store/post/post.selector';
import * as PostActions from '../store/post/post.actions';

export const postGuard: CanActivateFn = (route) => {
  const id = route.paramMap.get('postId');
  const router = inject(Router);
  const store = inject(Store<AppState>);

  function getPost(): Observable<Post | null> {
    return store.select(selectSelectedPost).pipe(
      tap((post) => {
        if (id && post?.id !== id) {
          store.dispatch(PostActions.loadPost({ id }));
        }
      }),
      filter((data) => data?.id === id),
      take(1)
    );
  }

  return getPost().pipe(
    switchMap(() => {
      return of(true);
    }),
    catchError(() => {
      router.navigate(['/posts']);

      return of(false);
    })
  );
};
