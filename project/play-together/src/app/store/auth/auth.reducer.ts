import { createReducer, on } from '@ngrx/store';
import * as AuthActions from './auth.actions';
import { initialAuthState } from './auth.state';

export const authReducer = createReducer(
  initialAuthState,
  on(AuthActions.login, (state) => ({
    ...state,
  })),
  on(AuthActions.register, (state) => ({
    ...state,
  })),
  on(AuthActions.loginSuccess, (state, { user, token }) => ({
    ...state,
    user,
    token,
    error: null,
  })),
  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    error,
  })),
  on(AuthActions.registerSuccess, (state, { user, token }) => ({
    ...state,
    user,
    token,
    error: null,
  })),
  on(AuthActions.getUser, (state) => ({
    ...state,
  })),
  on(AuthActions.registerFailure, (state, { error }) => ({
    ...state,
    error,
  })),
  on(AuthActions.logout, () => ({
    ...initialAuthState,
  })),
  on(AuthActions.sessionExpired, () => ({
    ...initialAuthState,
  })),
  on(AuthActions.deleteUserSuccess, () => ({
    ...initialAuthState,
  })),
  on(AuthActions.userSuccess, (state, { user }) => ({
    ...state,
    user,
    error: null,
  })),
  on(AuthActions.userFaliure, (state, { error }) => ({
    ...initialAuthState,
    error,
  })),
  on(AuthActions.updateUserSuccess, (state, { user }) => ({
    ...state,
    user,
  })),
  on(AuthActions.updateUserFailue, (state, { error }) => ({
    ...state,
    error,
  })),
  on(AuthActions.updateUser, (state) => ({
    ...state,
  }))
);
