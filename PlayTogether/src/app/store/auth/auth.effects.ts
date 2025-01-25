import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AuthService } from '../../services/auth/auth.service';
import * as AuthActions from './auth.actions';
import { catchError, map, mergeMap, of, tap } from 'rxjs';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Injectable()
export class AuthEffects {
  public constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  private actions$ = inject(Actions);
  // https://github.com/ngrx/platform/issues/3654
  public login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      mergeMap((action) =>
        this.authService.login(action.credentials).pipe(
          map((response) => {
            this.toastr.success('Successfully logged in');

            return AuthActions.loginSuccess({
              token: response.token,
              user: response.user,
            });
          }),
          catchError((error) => {
            this.toastr.error(error.error.message);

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

  public navigateOnLoginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loginSuccess, AuthActions.registerSuccess),
        tap(() => {
          this.router.navigate(['/dashboard']);
        })
      ),
    { dispatch: false }
  );

  public getUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.getUser),
      mergeMap(() =>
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
      mergeMap((action) =>
        this.authService.updateUser(action.credentials).pipe(
          map((response) => {
            this.toastr.success('Successfully updated');

            return AuthActions.updateUserSuccess({
              user: response,
            });
          }),
          catchError((error) => {
            this.toastr.error(error.error.message);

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

  public register$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.register),
      mergeMap((action) =>
        this.authService.register(action.credentials).pipe(
          map((response) => {
            this.toastr.success('Successfully registered');

            return AuthActions.registerSuccess({
              token: response.token,
              user: response.user,
            });
          }),
          catchError((error) => {
            this.toastr.error(error.error.message);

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
}
