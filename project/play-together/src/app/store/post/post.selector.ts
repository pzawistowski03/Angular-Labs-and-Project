import { createFeatureSelector, createSelector } from '@ngrx/store';
import { PostState } from './post.state';

export const selectPostState = createFeatureSelector<PostState>('posts');

export const selectPosts = createSelector(
  selectPostState,
  (state) => state.posts
);

export const selectPostPage = createSelector(
  selectPostState,
  (state) => state.page
);

export const selectPostQuery = createSelector(
  selectPostState,
  (state) => state.query
);

export const selectSelectedPost = createSelector(
  selectPostState,
  (state) => state.selectedPost
);

export const selectPostError = createSelector(
  selectPostState,
  (state) => state.error
);
