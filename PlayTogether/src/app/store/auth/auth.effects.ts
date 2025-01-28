import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AuthService } from '../../services/auth/auth.service';
import * as AuthActions from './auth.actions';
import {
  catchError,
  concatMap,
  exhaustMap,
  map,
  of,
  switchMap,
  tap,
} from 'rxjs';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { TranslateService } from '@ngx-translate/core';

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
      exhaustMap((action) =>
        this.authService.login(action.credentials).pipe(
          map((response) => {
            return AuthActions.loginSuccess({
              token: response.token,
              user: response.user,
              message: 'LOGIN.FORM.SUCCESS',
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
      exhaustMap((action) =>
        this.authService.register(action.credentials).pipe(
          map((response) => {
            return AuthActions.registerSuccess({
              token: response.token,
              user: response.user,
              message: 'SIGN_UP.FORM.SUCCESS',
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

  public authSuccess = createEffect(() =>
    this.actions$.pipe(
      ofType(
        AuthActions.loginSuccess,
        AuthActions.registerSuccess,
        AuthActions.updateUserSuccess,
        AuthActions.deleteUserSuccess
      ),
      switchMap((action) => {
        return this.translate.get(action.message).pipe(
          tap((translatedMessage) => {
            this.toastr.success(translatedMessage);
          })
        );
      })
    )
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
          return this.translate.get('ERROR.' + action.error).pipe(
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
          catchError((error) => {
            return of(
              AuthActions.userFaliure({
                error: error.error.message as string,
              })
            );
          })
        )
      )
    )
  );

  public updateUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.updateUser),
      concatMap((action) =>
        this.authService.updateUser(action.credentials).pipe(
          map((response) => {
            return AuthActions.updateUserSuccess({
              user: response,
              message: 'UPDATE.FORM.SUCCESS',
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
      exhaustMap((action) => {
        return this.authService.deleteUser(action.token).pipe(
          map(() => {
            return AuthActions.deleteUserSuccess({
              message: 'DELETE.SUCCESS',
            });
          }),
          catchError(() => {
            return of(
              AuthActions.deleteUserFailure({
                error: 'ERROR.INTERNAL',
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
          this.translate.get('LOGOUT.SUCCESS').pipe(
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
