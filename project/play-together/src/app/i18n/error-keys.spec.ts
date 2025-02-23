import { HttpErrorResponse } from '@angular/common/http';
import {
  FALLBACK_ERROR_KEY,
  extractErrorCode,
  toErrorKey,
  toErrorParams,
} from './error-keys';
import { LIMITS } from '../shared/validators/limits';

describe('toErrorKey', () => {
  it('should map known backend codes to translation keys', () => {
    expect(toErrorKey('BAD_CREDENTIALS')).toBe('errors.badCredentials');
    expect(toErrorKey('USERNAME_PATTERN')).toBe('validation.username.pattern');
  });

  it('should fall back to the generic error for unknown or missing codes', () => {
    expect(toErrorKey('Password must contain a digit')).toBe(
      FALLBACK_ERROR_KEY
    );
    expect(toErrorKey(undefined)).toBe(FALLBACK_ERROR_KEY);
    expect(toErrorKey(null)).toBe(FALLBACK_ERROR_KEY);
  });
});

describe('toErrorParams', () => {
  it('should provide the limits for codes that mention them', () => {
    expect(toErrorParams('USERNAME_LENGTH')).toEqual(LIMITS.username);
    expect(toErrorParams('AGE_MIN')).toEqual(LIMITS.age);
  });

  it('should provide nothing for codes without parameters', () => {
    expect(toErrorParams('BAD_CREDENTIALS')).toBeUndefined();
    expect(toErrorParams(null)).toBeUndefined();
  });
});

describe('extractErrorCode', () => {
  it('should return the backend code from the response body', () => {
    const error = new HttpErrorResponse({
      status: 409,
      error: { code: 'DATA_EXISTS' },
    });

    expect(extractErrorCode(error)).toBe('DATA_EXISTS');
  });

  it('should map the status when the body message is not a known code', () => {
    const error = new HttpErrorResponse({
      status: 404,
      error: { code: 'SOMETHING_UNKNOWN' },
    });

    expect(extractErrorCode(error)).toBe('NOT_FOUND');
  });

  it('should detect an unreachable server', () => {
    expect(extractErrorCode(new HttpErrorResponse({ status: 0 }))).toBe(
      'NETWORK'
    );
  });

  it('should survive responses without a body', () => {
    expect(
      extractErrorCode(new HttpErrorResponse({ status: 401, error: null }))
    ).toBe('UNAUTHORIZED');
    expect(
      extractErrorCode(new HttpErrorResponse({ status: 500, error: 'oops' }))
    ).toBe('INTERNAL');
  });

  it('should treat anything that is not an HTTP error as internal', () => {
    expect(extractErrorCode(new Error('boom'))).toBe('INTERNAL');
    expect(extractErrorCode(undefined)).toBe('INTERNAL');
  });
});
