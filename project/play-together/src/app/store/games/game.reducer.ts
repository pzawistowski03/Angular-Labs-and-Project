import { createReducer, on } from '@ngrx/store';
import * as GameActions from './game.actions';
import { initalGameState } from './game.state';

export const gameReducer = createReducer(
  initalGameState,
  on(GameActions.loadGames, (state) => ({ ...state })),
  on(GameActions.loadGamesSuccess, (state, { games }) => ({
    ...state,
    games,
    error: null,
  })),
  on(GameActions.loadGamesFailure, (state, { error }) => ({
    ...state,
    error,
  }))
);
