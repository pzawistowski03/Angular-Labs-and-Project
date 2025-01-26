import { UserCredentials } from '../../features/dto/auth.model';

export interface AuthState {
  token: string | null;
  user: UserCredentials | null;
  error: string | null;
  isLoaded: boolean;
}

export const initialAuthState: AuthState = {
  token: null,
  user: null,
  error: null,
  isLoaded: false,
};
