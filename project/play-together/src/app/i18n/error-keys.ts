/**
 * Maps the error codes returned by the backend (`message` of an error
 * response) to translation keys. Unknown codes fall back to a generic message
 * instead of leaking raw backend text into the UI.
 */
const ERROR_KEYS: Readonly<Record<string, string>> = {
  BAD_CREDENTIALS: 'errors.badCredentials',
  DATA_EXISTS: 'errors.dataExists',
  FORBIDDEN: 'errors.forbidden',
  INTERNAL: 'errors.internal',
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
};

export const FALLBACK_ERROR_KEY: string = 'errors.internal';

export function toErrorKey(code: string | null | undefined): string {
  return (code && ERROR_KEYS[code]) || FALLBACK_ERROR_KEY;
}
