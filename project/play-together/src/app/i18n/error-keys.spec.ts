import { FALLBACK_ERROR_KEY, toErrorKey } from './error-keys';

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
