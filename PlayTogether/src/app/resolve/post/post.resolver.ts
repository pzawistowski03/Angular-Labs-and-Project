import { ResolveFn } from '@angular/router';
import { Store } from '@ngrx/store';
import { inject } from '@angular/core';
import { AppState } from '../../store/auth';
import * as PostActions from '../../store/post/post.actions';
import { selectPostLoading, selectPosts } from '../../store/post/post.selector';
import { catchError, map, switchMap, take, throwError } from 'rxjs';
import { Post } from '../../features/dto/post.model';
export const postResolver: ResolveFn<Post[]> = () => {
  const store = inject(Store<AppState>);

  return store.select(selectPostLoading).pipe(
    take(1),
    map((loading) => {
      if (!loading) {
        store.dispatch(PostActions.loadPosts());
      }

      return true;
    }),
    switchMap(() =>
      store.select(selectPosts).pipe(
        take(1),
        catchError(() => {
          return throwError(() => new Error('Posts not found'));
        })
      )
    )
  );
};
