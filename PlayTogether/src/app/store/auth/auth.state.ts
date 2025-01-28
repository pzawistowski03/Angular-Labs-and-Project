import { UserCredentials } from '../../features/dto/auth.model';

export interface AuthState {
  token: string | null;
  user: UserCredentials | null;
  error: string | null;
  message: string | null;
  loading: boolean;
}

export const initialAuthState: AuthState = {
  token: null,
  user: null,
  error: null,
  loading: false,
  message: null,
};
