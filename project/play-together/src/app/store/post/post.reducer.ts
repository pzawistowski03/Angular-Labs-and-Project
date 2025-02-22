import { createReducer, on } from '@ngrx/store';
import * as PostActions from './post.actions';
import { initialPostState } from './post.state';

export const postReducer = createReducer(
  initialPostState,
  on(PostActions.loadPosts, (state, { query }) => ({ ...state, query })),
  on(PostActions.loadPostsSuccess, (state, { page }) => ({
    ...state,
    posts: page.content,
    page: page.page,
    error: null,
  })),
  on(PostActions.loadPostsFailure, (state, { error }) => ({
    ...state,
    error,
  })),
  on(PostActions.createPostFailure, (state, { error }) => ({
    ...state,
    error,
  })),
  on(PostActions.deletePostSuccess, (state) => ({
    ...state,
  })),
  on(PostActions.deletePostFailure, (state, { error }) => ({
    ...state,
    error,
  })),
  on(PostActions.loadPost, (state) => ({ ...state })),
  on(PostActions.loadPostSuccess, (state, { post }) => ({
    ...state,
    selectedPost: post,
    error: null,
  })),
  on(PostActions.loadPostFailure, (state, { error }) => ({
    ...state,
    error,
  })),
  on(PostActions.updatePost, (state) => ({ ...state })),
  on(PostActions.updatePostSuccess, (state, { post }) => ({
    ...state,
    selectedPost: post,
    error: null,
  })),
  on(PostActions.updatePostFailure, (state, { error }) => ({
    ...state,
    error,
  }))
);
