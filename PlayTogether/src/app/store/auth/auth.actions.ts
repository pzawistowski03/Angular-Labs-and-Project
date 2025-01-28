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
  props<{ token: string; user: UserCredentials; message: string }>()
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
  props<{ token: string; user: UserCredentials; message: string }>()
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
  props<{ user: UserCredentials; message: string }>()
);

export const deleteUser = createAction(
  '[User] Delete',
  props<{ token: string }>()
);

export const deleteUserSuccess = createAction(
  '[User] Delete success',
  props<{ message: string }>()
);

export const deleteUserFailure = createAction(
  '[User] Delete failure',
  props<{ error: string }>()
);

export const logout = createAction('[Auth] Logout');
