import { createFeatureSelector, createSelector } from '@ngrx/store';
import { GameState } from './game.state';

export const selectGameState = createFeatureSelector<GameState>('games');

export const selectGames = createSelector(
  selectGameState,
  (state) => state.games
);

export const selectGameError = createSelector(
  selectGameState,
  (state) => state.error
);

export const selectGameLoading = createSelector(
  selectGameState,
  (state) => state.loading
);
