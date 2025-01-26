import { createReducer, on } from '@ngrx/store';
import * as PostActions from './post.actions';
import { initialPostState, PostState } from './post.state';

export const postReducer = createReducer(
  initialPostState,
  on(PostActions.loadPosts, (state) => ({ ...state })),
  on(PostActions.loadPostsSuccess, (state, { posts }) => ({
    ...state,
    posts,
    error: null,
  })),
  on(PostActions.loadPostsFailure, (state, { error }) => ({
    ...state,
    error,
  })),
  on(PostActions.createPostSuccess, (state, { post }) => ({
    ...state,
    posts: [...state.posts, post],
  })),
  on(PostActions.createPostFailure, (state, { error }) => ({
    ...state,
    error,
  })),
  on(PostActions.deletePostSuccess, (state, { id }) => ({
    ...state,
    posts: state.posts.filter((post) => post.id !== id),
  })),
  on(PostActions.deletePostFailure, (state, { error }) => ({
    ...state,
    error,
  }))
);
