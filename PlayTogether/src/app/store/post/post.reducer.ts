import { createReducer, on } from '@ngrx/store';
import * as PostActions from './post.actions';
import { initialPostState } from './post.state';

export const postReducer = createReducer(
  initialPostState,
  on(PostActions.loadPosts, (state) => ({ ...state, loading: true })),
  on(PostActions.loadPostsSuccess, (state, { posts }) => ({
    ...state,
    posts,
    loading: false,
    error: null,
  })),
  on(PostActions.loadPostsFailure, (state, { error }) => ({
    ...state,
    loading: false,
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
  })),
  on(PostActions.loadPost, (state) => ({ ...state, loading: true })),
  on(PostActions.loadPostSuccess, (state, { post }) => ({
    ...state,
    selectedPost: post,
    loading: false,
    error: null,
  })),
  on(PostActions.loadPostFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(PostActions.updatePost, (state) => ({ ...state, loading: true })),
  on(PostActions.updatePostSuccess, (state, { post }) => ({
    ...state,
    selectedPost: post,
    loading: false,
    error: null,
  })),
  on(PostActions.updatePostFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  }))
);
