import { createAction, props } from '@ngrx/store';
import { Game } from '../../features/dto/game.model';

export const loadGames = createAction('[Games] Load Games');

export const loadGamesSuccess = createAction(
  '[Games] Load Games Success',
  props<{ games: Game[] }>()
);

export const loadGamesFailure = createAction(
  '[Games] Load Games Failure',
  props<{ error: string }>()
);
