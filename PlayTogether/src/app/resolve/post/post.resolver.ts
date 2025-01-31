import { ResolveFn } from '@angular/router';
import { Store } from '@ngrx/store';
import { inject } from '@angular/core';
import { AppState } from '../../store/auth';
import * as PostActions from '../../store/post/post.actions';
export const postResolver: ResolveFn<void> = () => {
  const store = inject(Store<AppState>);

  return store.dispatch(PostActions.loadPosts());
};
