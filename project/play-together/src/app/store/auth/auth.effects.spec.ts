import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Action } from '@ngrx/store';
import { provideMockActions } from '@ngrx/effects/testing';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { firstValueFrom, Observable, of, throwError } from 'rxjs';

import { AuthEffects } from './auth.effects';
import * as AuthActions from './auth.actions';
import { AuthService } from '../../services/auth/auth.service';
import { TEST_USER } from '../../../testing/fixtures';

describe('AuthEffects', () => {
  let actions$: Observable<Action>;
  let effects: AuthEffects;
  let authService: jasmine.SpyObj<AuthService>;
  let toastr: jasmine.SpyObj<ToastrService>;
  let router: jasmine.SpyObj<Router>;

  const credentials = { email: TEST_USER.email, password: 'Abcdef1!' };

  function httpError(status: number, code?: string): HttpErrorResponse {
    return new HttpErrorResponse({
      status,
      error: code ? { code } : null,
    });
  }

  beforeEach(() => {
    authService = jasmine.createSpyObj<AuthService>('AuthService', [
      'login',
      'register',
      'getUserByToken',
      'updateUser',
      'deleteUser',
    ]);
    toastr = jasmine.createSpyObj<ToastrService>('ToastrService', [
      'success',
      'error',
    ]);
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);

    TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
      providers: [
        AuthEffects,
        provideMockActions(() => actions$),
        { provide: AuthService, useValue: authService },
        { provide: ToastrService, useValue: toastr },
        { provide: Router, useValue: router },
      ],
    });
    effects = TestBed.inject(AuthEffects);
  });

  it('login$ should emit loginSuccess with the token and user', async () => {
    authService.login.and.returnValue(of({ token: 'jwt', user: TEST_USER }));
    actions$ = of(AuthActions.login({ credentials }));

    expect(await firstValueFrom(effects.login$)).toEqual(
      AuthActions.loginSuccess({ token: 'jwt', user: TEST_USER })
    );
  });

  it('login$ should emit the backend error code on failure', async () => {
    authService.login.and.returnValue(
      throwError(() => httpError(401, 'BAD_CREDENTIALS'))
    );
    actions$ = of(AuthActions.login({ credentials }));

    expect(await firstValueFrom(effects.login$)).toEqual(
      AuthActions.loginFailure({ error: 'BAD_CREDENTIALS' })
    );
  });

  it('login$ should report an unreachable server', async () => {
    authService.login.and.returnValue(throwError(() => httpError(0)));
    actions$ = of(AuthActions.login({ credentials }));

    expect(await firstValueFrom(effects.login$)).toEqual(
      AuthActions.loginFailure({ error: 'NETWORK' })
    );
  });

  it('register$ should emit registerFailure when the data already exists', async () => {
    authService.register.and.returnValue(
      throwError(() => httpError(409, 'DATA_EXISTS'))
    );
    actions$ = of(
      AuthActions.register({
        credentials: { ...TEST_USER, password: 'Abcdef1!' },
      })
    );

    expect(await firstValueFrom(effects.register$)).toEqual(
      AuthActions.registerFailure({ error: 'DATA_EXISTS' })
    );
  });

  it('getUser$ should emit userSuccess with the loaded user', async () => {
    authService.getUserByToken.and.returnValue(of(TEST_USER));
    actions$ = of(AuthActions.getUser());

    expect(await firstValueFrom(effects.getUser$)).toEqual(
      AuthActions.userSuccess({ user: TEST_USER })
    );
  });

  it('getUser$ should emit userFaliure when the token is rejected', async () => {
    authService.getUserByToken.and.returnValue(
      throwError(() => httpError(401))
    );
    actions$ = of(AuthActions.getUser());

    expect(await firstValueFrom(effects.getUser$)).toEqual(
      AuthActions.userFaliure({ error: 'FORBIDDEN' })
    );
  });

  it('getUser$ should send the user to the login page when loading fails', async () => {
    actions$ = of(AuthActions.userFaliure({ error: 'FORBIDDEN' }));

    await firstValueFrom(effects.getUserFailure$);

    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('deleteUser$ should emit deleteUserSuccess without sending a token itself', async () => {
    authService.deleteUser.and.returnValue(of(undefined));
    actions$ = of(AuthActions.deleteUser());

    expect(await firstValueFrom(effects.deleteUser$)).toEqual(
      AuthActions.deleteUserSuccess()
    );
    expect(authService.deleteUser).toHaveBeenCalledWith();
  });

  it('deleteUser$ should emit deleteUserFailure when the request fails', async () => {
    authService.deleteUser.and.returnValue(throwError(() => httpError(500)));
    actions$ = of(AuthActions.deleteUser());

    expect(await firstValueFrom(effects.deleteUser$)).toEqual(
      AuthActions.deleteUserFailure({ error: 'INTERNAL' })
    );
  });

  it('deleteUser$ should announce the deletion and leave for the login page', async () => {
    actions$ = of(AuthActions.deleteUserSuccess());

    await firstValueFrom(effects.deleteSuccess$);

    expect(toastr.success).toHaveBeenCalledWith('profile.deleteSuccess');
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('notifications should show the translated error of any auth failure', async () => {
    actions$ = of(AuthActions.loginFailure({ error: 'BAD_CREDENTIALS' }));

    await firstValueFrom(effects.authFailure$);

    expect(toastr.error).toHaveBeenCalledWith('errors.badCredentials');
  });

  it('notifications should explain an expired session and return to the login page', async () => {
    actions$ = of(AuthActions.sessionExpired());

    await firstValueFrom(effects.sessionExpired$);

    expect(toastr.error).toHaveBeenCalledWith('errors.sessionExpired');
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('notifications should confirm the logout and open the login page', async () => {
    actions$ = of(AuthActions.logout());

    await firstValueFrom(effects.logout$);

    expect(toastr.success).toHaveBeenCalledWith('auth.logoutSuccess');
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('notifications should open the posts page after logging in', async () => {
    actions$ = of(AuthActions.loginSuccess({ token: 'jwt', user: TEST_USER }));

    await firstValueFrom(effects.navigateOnLoginSuccess$);

    expect(router.navigate).toHaveBeenCalledWith(['/posts']);
  });
});
