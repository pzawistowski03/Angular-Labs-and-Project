import { ResolveFn } from '@angular/router';
import { Post } from '../../features/dto/post.model';
import { Store } from '@ngrx/store';
import { inject } from '@angular/core';
import { AppState } from '../../store/auth';
import * as PostActions from '../../store/post/post.actions';
import { selectPosts } from '../../store/post/post.selector';
export const postResolver: ResolveFn<Post[] | null> = () => {
  const store = inject(Store<AppState>);

  store.dispatch(PostActions.loadPosts());

  return store.select(selectPosts);
};
