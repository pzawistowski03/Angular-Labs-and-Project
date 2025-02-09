import { UserCredentials } from './auth.model';

export interface ErrorResponseDto {
  readonly token: string;
  readonly user: UserCredentials;
}
