import { createReducer, on } from '@ngrx/store';
import * as GameActions from './game.actions';
import { initalGameState } from './game.state';

export const gameReducer = createReducer(
  initalGameState,
  on(GameActions.loadGames, (state) => ({ ...state, loading: true })),
  on(GameActions.loadGamesSuccess, (state, { games }) => ({
    ...state,
    games,
    loading: false,
    error: null,
  })),
  on(GameActions.loadGamesFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  }))
);
