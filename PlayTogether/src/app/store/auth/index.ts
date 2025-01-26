import { ActionReducerMap } from '@ngrx/store';
import { authReducer } from './auth.reducer';
import { AuthState } from './auth.state';
import { PostState } from '../post/post.state';
import { postReducer } from '../post/post.reducer';

export interface AppState {
  auth: AuthState;
  posts: PostState;
}

export const reducers: ActionReducerMap<AppState> = {
  auth: authReducer,
  posts: postReducer,
};
