import { createFeatureSelector, createSelector } from '@ngrx/store';
import { PostState } from './post.state';

export const selectPostState = createFeatureSelector<PostState>('posts');

export const selectPosts = createSelector(
  selectPostState,
  (state) => state.posts
);

export const selectSelectedPost = createSelector(
  selectPostState,
  (state) => state.selectedPost
);

export const selectPostError = createSelector(
  selectPostState,
  (state) => state.error
);

export const selectPostLoading = createSelector(
  selectPostState,
  (state) => state.loading
);
