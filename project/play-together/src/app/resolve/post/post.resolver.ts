import { ResolveFn } from '@angular/router';
import { Store } from '@ngrx/store';
import { inject } from '@angular/core';
import { AppState } from '../../store/auth';
import * as PostActions from '../../store/post/post.actions';
import { DEFAULT_POST_QUERY } from '../../features/dto/post.model';
export const postResolver: ResolveFn<void> = () => {
  const store = inject(Store<AppState>);

  return store.dispatch(PostActions.loadPosts({ query: DEFAULT_POST_QUERY }));
};
