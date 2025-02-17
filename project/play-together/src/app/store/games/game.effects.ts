import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
import * as GameActions from './game.actions';
import { ToastrService } from 'ngx-toastr';
import { TranslateService } from '@ngx-translate/core';
import { GameService } from '../../services/game/game.service';
import { extractErrorCode, toErrorKey } from '../../i18n/error-keys';

@Injectable()
export class GameEffects {
  public constructor(
    private gameService: GameService,
    private toastr: ToastrService,
    private translate: TranslateService
  ) {}

  private actions$ = inject(Actions);

  public loadGames$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GameActions.loadGames),
      switchMap(() =>
        this.gameService.getAllGame().pipe(
          map((games) => GameActions.loadGamesSuccess({ games })),
          catchError((error: unknown) =>
            of(GameActions.loadGamesFailure({ error: extractErrorCode(error) }))
          )
        )
      )
    )
  );

  public loadGamesFailure$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(GameActions.loadGamesFailure),
        switchMap((action) =>
          this.translate
            .get(toErrorKey(action.error))
            .pipe(tap((message: string) => this.toastr.error(message)))
        )
      ),
    { dispatch: false }
  );
}
