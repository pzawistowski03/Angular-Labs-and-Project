import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AuthService } from '../../services/auth/auth.service';
import * as AuthActions from './auth.actions';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { TranslateService } from '@ngx-translate/core';
import { toErrorKey } from '../../i18n/error-keys';

@Injectable()
export class AuthEffects {
  public constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService,
    private translate: TranslateService
  ) {}

  private actions$ = inject(Actions);
  // https://github.com/ngrx/platform/issues/3654
  public login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      switchMap((action) =>
        this.authService.login(action.credentials).pipe(
          map((response) => {
            return AuthActions.loginSuccess({
              token: response.token,
              user: response.user,
            });
          }),
          catchError((error) => {
            return of(
              AuthActions.loginFailure({
                error: error.error.message as string,
              })
            );
          })
        )
      )
    )
  );

  public register$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.register),
      switchMap((action) =>
        this.authService.register(action.credentials).pipe(
          map((response) => {
            return AuthActions.registerSuccess({
              token: response.token,
              user: response.user,
            });
          }),
          catchError((error) => {
            return of(
              AuthActions.registerFailure({
                error: error.error.message as string,
              })
            );
          })
        )
      )
    )
  );

  public registerSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.registerSuccess),
        switchMap(() => {
          return this.translate.get('auth.signUpSuccess').pipe(
            tap((translatedMessage) => {
              this.toastr.success(translatedMessage);
            })
          );
        })
      ),
    { dispatch: false }
  );

  public deleteSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.deleteUserSuccess),
        switchMap(() => {
          return this.translate.get('profile.deleteSuccess').pipe(
            tap((translatedMessage) => {
              this.toastr.success(translatedMessage);
            })
          );
        })
      ),
    { dispatch: false }
  );

  public loginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loginSuccess),
        switchMap(() => {
          return this.translate.get('auth.loginSuccess').pipe(
            tap((translatedMessage) => {
              this.toastr.success(translatedMessage);
            })
          );
        })
      ),
    { dispatch: false }
  );

  public updateSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.updateUserSuccess),
        switchMap(() => {
          return this.translate.get('profile.updateSuccess').pipe(
            tap((translatedMessage) => {
              this.toastr.success(translatedMessage);
            })
          );
        })
      ),
    { dispatch: false }
  );

  public authFailure$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          AuthActions.deleteUserFailure,
          AuthActions.loginFailure,
          AuthActions.registerFailure,
          AuthActions.updateUserFailue
        ),
        switchMap((action) => {
          return this.translate.get(toErrorKey(action.error)).pipe(
            tap((translatedError) => {
              this.toastr.error(translatedError);
            })
          );
        })
      ),
    { dispatch: false }
  );

  public navigateOnLoginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loginSuccess, AuthActions.registerSuccess),
        tap(() => {
          this.router.navigate(['/posts']);
        })
      ),
    { dispatch: false }
  );

  public getUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.getUser),
      switchMap(() =>
        this.authService.getUserByToken().pipe(
          map((response) => {
            return AuthActions.userSuccess({
              user: response,
            });
          }),
          catchError(() => {
            return of(
              AuthActions.userFaliure({
                error: 'FORBIDDEN',
              })
            );
          })
        )
      )
    )
  );

  public getUserFailure$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.userFaliure),
        switchMap(() => {
          this.router.navigate(['/login']);

          return of(false);
        })
      ),
    { dispatch: false }
  );

  public updateUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.updateUser),
      switchMap((action) =>
        this.authService.updateUser(action.credentials).pipe(
          map((response) => {
            return AuthActions.updateUserSuccess({
              user: response,
            });
          }),
          catchError((error) => {
            return of(
              AuthActions.updateUserFailue({
                error: error.error.message as string,
              })
            );
          })
        )
      )
    )
  );

  public deleteUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.deleteUser),
      switchMap((action) => {
        return this.authService.deleteUser(action.token).pipe(
          map(() => {
            return AuthActions.deleteUserSuccess({
              message: 'profile.deleteSuccess',
            });
          }),
          catchError(() => {
            return of(
              AuthActions.deleteUserFailure({
                error: 'INTERNAL',
              })
            );
          })
        );
      })
    )
  );

  public logout$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.logout, AuthActions.deleteUserSuccess),
        switchMap(() =>
          this.translate.get('auth.logoutSuccess').pipe(
            tap((translatedMessage) => {
              this.toastr.success(translatedMessage);
              this.router.navigate(['/login']);
            })
          )
        )
      ),
    { dispatch: false }
  );
}
