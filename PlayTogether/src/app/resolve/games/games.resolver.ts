import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { AppState } from '../../store/auth';
import { Store } from '@ngrx/store';
import {} from '../../store/games/game.selector';

import * as GameActions from '../../store/games/game.actions';
export const gamesResolver: ResolveFn<void> = () => {
  const store = inject(Store<AppState>);

  return store.dispatch(GameActions.loadGames());
};
