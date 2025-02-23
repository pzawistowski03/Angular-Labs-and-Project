import { HttpErrorResponse } from '@angular/common/http';
import { LIMITS } from '../shared/validators/limits';
import { MessageParams } from '../shared/validators/validation-messages';

const ERROR_KEYS: Readonly<Record<string, string>> = {
  BAD_CREDENTIALS: 'errors.badCredentials',
  DATA_EXISTS: 'errors.dataExists',
  FORBIDDEN: 'errors.forbidden',
  INTERNAL: 'errors.internal',
  NETWORK: 'errors.network',
  NOT_FOUND: 'errors.notFound',
  NOT_POST_OWNER: 'errors.forbidden',
  INVALID_REQUEST: 'errors.invalidRequest',
  UNAUTHORIZED: 'errors.sessionExpired',
  FIRST_NAME_REQUIRED: 'validation.firstName.required',
  FIRST_NAME_LENGTH: 'validation.firstName.length',
  FIRST_NAME_PATTERN: 'validation.firstName.pattern',
  LAST_NAME_REQUIRED: 'validation.lastName.required',
  LAST_NAME_LENGTH: 'validation.lastName.length',
  LAST_NAME_PATTERN: 'validation.lastName.pattern',
  USERNAME_REQUIRED: 'validation.username.required',
  USERNAME_LENGTH: 'validation.username.length',
  USERNAME_PATTERN: 'validation.username.pattern',
  EMAIL_REQUIRED: 'validation.email.required',
  EMAIL_INVALID: 'validation.email.invalid',
  PASSWORD_REQUIRED: 'validation.password.required',
  PASSWORD_LENGTH: 'validation.password.length',
  PASSWORD_PATTERN: 'validation.password.pattern',
  TITLE_REQUIRED: 'validation.title.required',
  TITLE_LENGTH: 'validation.title.length',
  CONTENT_REQUIRED: 'validation.content.required',
  CONTENT_LENGTH: 'validation.content.length',
  AGE_REQUIRED: 'validation.age.required',
  AGE_MIN: 'validation.age.min',
  AGE_MAX: 'validation.age.max',
  GAMES_REQUIRED: 'validation.games.required',
};

const ERROR_PARAMS: Readonly<Record<string, MessageParams>> = {
  FIRST_NAME_LENGTH: LIMITS.name,
  LAST_NAME_LENGTH: LIMITS.name,
  USERNAME_LENGTH: LIMITS.username,
  PASSWORD_LENGTH: LIMITS.password,
  TITLE_LENGTH: LIMITS.title,
  CONTENT_LENGTH: LIMITS.content,
  AGE_MIN: LIMITS.age,
  AGE_MAX: LIMITS.age,
};

const STATUS_CODES: Readonly<Record<number, string>> = {
  0: 'NETWORK',
  400: 'INVALID_REQUEST',
  401: 'UNAUTHORIZED',
  403: 'FORBIDDEN',
  404: 'NOT_FOUND',
};

export const FALLBACK_ERROR_KEY: string = 'errors.internal';

export function toErrorKey(code: string | null | undefined): string {
  return (code && ERROR_KEYS[code]) || FALLBACK_ERROR_KEY;
}

export function toErrorParams(
  code: string | null | undefined
): MessageParams | undefined {
  return code ? ERROR_PARAMS[code] : undefined;
}

export function extractErrorCode(error: unknown): string {
  if (!(error instanceof HttpErrorResponse)) {
    return 'INTERNAL';
  }

  const body: unknown = error.error;
  if (
    typeof body === 'object' &&
    body !== null &&
    'code' in body &&
    typeof body.code === 'string' &&
    body.code in ERROR_KEYS
  ) {
    return body.code;
  }

  return STATUS_CODES[error.status] ?? 'INTERNAL';
}
