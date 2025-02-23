import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { Action } from '@ngrx/store';
import { provideMockActions } from '@ngrx/effects/testing';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { firstValueFrom, Observable, of, throwError } from 'rxjs';

import { GameEffects } from './game.effects';
import * as GameActions from './game.actions';
import { GameService } from '../../services/game/game.service';
import { TEST_GAME } from '../../../testing/fixtures';

describe('GameEffects', () => {
  let actions$: Observable<Action>;
  let effects: GameEffects;
  let gameService: jasmine.SpyObj<GameService>;
  let toastr: jasmine.SpyObj<ToastrService>;

  beforeEach(() => {
    gameService = jasmine.createSpyObj<GameService>('GameService', [
      'getAllGame',
    ]);
    toastr = jasmine.createSpyObj<ToastrService>('ToastrService', [
      'success',
      'error',
    ]);

    TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
      providers: [
        GameEffects,
        provideMockActions(() => actions$),
        { provide: GameService, useValue: gameService },
        { provide: ToastrService, useValue: toastr },
      ],
    });
    effects = TestBed.inject(GameEffects);
  });

  it('should load the games', async () => {
    gameService.getAllGame.and.returnValue(of([TEST_GAME]));
    actions$ = of(GameActions.loadGames());

    expect(await firstValueFrom(effects.loadGames$)).toEqual(
      GameActions.loadGamesSuccess({ games: [TEST_GAME] })
    );
  });

  it('should report a failure with the error code', async () => {
    gameService.getAllGame.and.returnValue(
      throwError(() => new HttpErrorResponse({ status: 0 }))
    );
    actions$ = of(GameActions.loadGames());

    expect(await firstValueFrom(effects.loadGames$)).toEqual(
      GameActions.loadGamesFailure({ error: 'NETWORK' })
    );
  });

  it('should show a translated toast when loading fails', async () => {
    actions$ = of(GameActions.loadGamesFailure({ error: 'NETWORK' }));

    await firstValueFrom(effects.loadGamesFailure$);

    expect(toastr.error).toHaveBeenCalledWith('errors.network');
  });
});
