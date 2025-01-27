import { createAction, props } from '@ngrx/store';
import { Post, PostCreateDto } from '../../features/dto/post.model';

export const loadPosts = createAction('[Post] Load Posts');

export const loadPostsSuccess = createAction(
  '[Post] Load Posts Success',
  props<{ posts: Post[] }>()
);

export const loadPostsFailure = createAction(
  '[Post] Load Posts Failure',
  props<{ error: string }>()
);

export const loadPost = createAction(
  '[Post] Load Post',
  props<{ id: string }>()
);

export const loadPostSuccess = createAction(
  '[Post] Load Post Success',
  props<{ post: Post }>()
);

export const loadPostFailure = createAction(
  '[Post] Load Post Failure',
  props<{ error: string }>()
);

export const createPost = createAction(
  '[Post] Create Post',
  props<{ post: PostCreateDto }>()
);

export const createPostSuccess = createAction(
  '[Post] Create Post Success',
  props<{ post: Post }>()
);

export const createPostFailure = createAction(
  '[Post] Create Post Failure',
  props<{ error: string }>()
);

export const updatePost = createAction(
  '[Post] Update Post',
  props<{ post: PostCreateDto; id: string }>()
);

export const updatePostSuccess = createAction(
  '[Post] Update Post Success',
  props<{ post: Post }>()
);

export const updatePostFailure = createAction(
  '[Post] Update Post Failure',
  props<{ error: string }>()
);

export const deletePost = createAction(
  '[Post] Delete Post',
  props<{ id: string }>()
);

export const deletePostSuccess = createAction(
  '[Post] Delete Post Success',
  props<{ id: string }>()
);

export const deletePostFailure = createAction(
  '[Post] Delete Post Failure',
  props<{ error: string }>()
);
