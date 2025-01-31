import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import * as GameActions from './game.actions';
import { ToastrService } from 'ngx-toastr';
import { GameService } from '../../services/game/game.service';

@Injectable()
export class GameEffects {
  public constructor(
    private gameService: GameService,
    private toastr: ToastrService
  ) {}

  private actions$ = inject(Actions);

  public loadPosts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GameActions.loadGames),
      switchMap(() =>
        this.gameService.getAllGame().pipe(
          map((games) => GameActions.loadGamesSuccess({ games })),
          catchError((error) => {
            this.toastr.error('Could not load posts');

            return of(
              GameActions.loadGamesFailure({
                error: error.error.message as string,
              })
            );
          })
        )
      )
    )
  );
}
