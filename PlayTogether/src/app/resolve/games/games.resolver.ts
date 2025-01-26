import { ResolveFn } from '@angular/router';
import { Game } from '../../features/dto/game.model';
import { inject } from '@angular/core';
import { AppState } from '../../store/auth';
import { Store } from '@ngrx/store';
import {
  selectGameLoading,
  selectGames,
} from '../../store/games/game.selector';
import { catchError, map, switchMap, take, throwError } from 'rxjs';
import * as GameActions from '../../store/games/game.actions';
export const gamesResolver: ResolveFn<Game[]> = () => {
  const store = inject(Store<AppState>);

  return store.select(selectGameLoading).pipe(
    take(1),
    map((loading) => {
      if (!loading) {
        store.dispatch(GameActions.loadGames());
      }

      return true;
    }),
    switchMap(() =>
      store.select(selectGames).pipe(
        take(1),
        catchError(() => {
          return throwError(() => new Error('Games not found'));
        })
      )
    )
  );
};
