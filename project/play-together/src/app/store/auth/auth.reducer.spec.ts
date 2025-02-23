import { authReducer } from './auth.reducer';
import * as AuthActions from './auth.actions';
import { AuthState, initialAuthState } from './auth.state';
import { TEST_USER } from '../../../testing/fixtures';

describe('authReducer', () => {
  const signedIn: AuthState = {
    token: 'token',
    user: TEST_USER,
    error: null,
  };

  it('should keep the token and user after a successful login', () => {
    const state = authReducer(
      { ...initialAuthState, error: 'BAD_CREDENTIALS' },
      AuthActions.loginSuccess({ token: 'token', user: TEST_USER })
    );

    expect(state).toEqual(signedIn);
  });

  it('should keep the token and user after a successful registration', () => {
    const state = authReducer(
      initialAuthState,
      AuthActions.registerSuccess({ token: 'token', user: TEST_USER })
    );

    expect(state).toEqual(signedIn);
  });

  it('should store the error code when logging in fails', () => {
    const state = authReducer(
      initialAuthState,
      AuthActions.loginFailure({ error: 'BAD_CREDENTIALS' })
    );

    expect(state.error).toBe('BAD_CREDENTIALS');
    expect(state.token).toBeNull();
  });

  it('should clear everything on logout', () => {
    expect(authReducer(signedIn, AuthActions.logout())).toEqual(
      initialAuthState
    );
  });

  it('should clear everything when the session expires', () => {
    expect(authReducer(signedIn, AuthActions.sessionExpired())).toEqual(
      initialAuthState
    );
  });

  it('should stay signed in until the account was actually deleted', () => {
    expect(authReducer(signedIn, AuthActions.deleteUser())).toEqual(signedIn);
    expect(
      authReducer(signedIn, AuthActions.deleteUserFailure({ error: 'NETWORK' }))
        .token
    ).toBe('token');
    expect(authReducer(signedIn, AuthActions.deleteUserSuccess())).toEqual(
      initialAuthState
    );
  });

  it('should drop the session when the user cannot be loaded', () => {
    const state = authReducer(
      signedIn,
      AuthActions.userFaliure({ error: 'FORBIDDEN' })
    );

    expect(state).toEqual({ ...initialAuthState, error: 'FORBIDDEN' });
  });

  it('should replace the user after a profile update', () => {
    const updated = { ...TEST_USER, firstName: 'Changed' };

    const state = authReducer(
      signedIn,
      AuthActions.updateUserSuccess({ user: updated })
    );

    expect(state.user).toEqual(updated);
    expect(state.token).toBe('token');
  });
});
