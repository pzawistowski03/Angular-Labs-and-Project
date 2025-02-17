import { createAction, props } from '@ngrx/store';
import {
  LoginRequestDto,
  RegisterRequestDto,
  UserCredentials,
} from '../../features/dto/auth.model';
export const login = createAction(
  '[Auth] Login',
  props<{ credentials: LoginRequestDto }>()
);

export const loginSuccess = createAction(
  '[Auth] Login Success',
  props<{ token: string; user: UserCredentials }>()
);

export const userSuccess = createAction(
  '[Auth] Get User by token Success',
  props<{ user: UserCredentials }>()
);

export const getUser = createAction('[Auth] Get user by token');

export const userFaliure = createAction(
  '[Auth] Get User by token Failure',
  props<{ error: string }>()
);

export const loginFailure = createAction(
  '[Auth] Login Failure',
  props<{ error: string }>()
);

export const register = createAction(
  '[Auth] Register',
  props<{ credentials: RegisterRequestDto }>()
);

export const registerSuccess = createAction(
  '[Auth] Register Success',
  props<{ token: string; user: UserCredentials }>()
);

export const registerFailure = createAction(
  '[Auth] Register Failure',
  props<{ error: string }>()
);

export const updateUser = createAction(
  '[User] Update',
  props<{ credentials: RegisterRequestDto }>()
);

export const updateUserFailue = createAction(
  '[User] Update failure',
  props<{ error: string }>()
);

export const updateUserSuccess = createAction(
  '[User] Update Success',
  props<{ user: UserCredentials }>()
);

export const deleteUser = createAction('[User] Delete');

export const deleteUserSuccess = createAction('[User] Delete success');

export const deleteUserFailure = createAction(
  '[User] Delete failure',
  props<{ error: string }>()
);

export const logout = createAction('[Auth] Logout');

export const sessionExpired = createAction('[Auth] Session expired');
