import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '../../store/auth';
import {
  selectPostLoading,
  selectSelectedPost,
} from '../../store/post/post.selector';
import { catchError, map, switchMap, take, throwError } from 'rxjs';
import * as PostActions from '../../store/post/post.actions';
import { Post } from '../../features/dto/post.model';
export const selectedPostResolver: ResolveFn<Post | null> = (route, state) => {
  const store = inject(Store<AppState>);
  const router = inject(Router);
  const id = route.paramMap.get('postId')!;

  return store.select(selectPostLoading).pipe(
    take(1),
    map((loading) => {
      if (!loading) {
        store.dispatch(PostActions.loadPost({ id }));
      }

      return true;
    }),
    switchMap(() =>
      store.select(selectSelectedPost).pipe(
        take(1),
        catchError(() => {
          router.navigate(['/posts']);

          return throwError(() => new Error('Posts not found'));
        })
      )
    )
  );
};
