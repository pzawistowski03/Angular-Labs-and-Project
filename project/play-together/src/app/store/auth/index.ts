import { ActionReducerMap } from '@ngrx/store';
import { authReducer } from './auth.reducer';
import { AuthState } from './auth.state';
import { PostState } from '../post/post.state';
import { postReducer } from '../post/post.reducer';
import { GameState } from '../games/game.state';
import { gameReducer } from '../games/game.reducer';

export interface AppState {
  auth: AuthState;
  posts: PostState;
  games: GameState;
}

export const reducers: ActionReducerMap<AppState> = {
  auth: authReducer,
  posts: postReducer,
  games: gameReducer,
};
