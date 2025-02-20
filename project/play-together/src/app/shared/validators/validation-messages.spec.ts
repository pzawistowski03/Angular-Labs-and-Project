import { FormControl, Validators } from '@angular/forms';

import {
  firstValidationMessage,
  VALIDATION_MESSAGES,
} from './validation-messages';

describe('firstValidationMessage', () => {
  const messages = {
    required: 'validation.required',
    minlength: 'validation.length',
    pattern: 'validation.pattern',
  };

  it('should return nothing for a valid control', () => {
    const control = new FormControl('abcd', Validators.required);

    expect(firstValidationMessage(control, messages)).toBeNull();
  });

  it('should return nothing when there is no control', () => {
    expect(firstValidationMessage(null, messages)).toBeNull();
  });

  it('should pick the message of the failing validator', () => {
    const control = new FormControl('a', Validators.minLength(2));

    expect(firstValidationMessage(control, messages)).toBe('validation.length');
  });

  it('should prefer the message listed first when several validators fail', () => {
    const control = new FormControl('', [
      Validators.required,
      Validators.minLength(2),
    ]);

    expect(firstValidationMessage(control, messages)).toBe(
      'validation.required'
    );
  });

  it('should ignore errors that have no message', () => {
    const control = new FormControl('abc', Validators.maxLength(2));

    expect(firstValidationMessage(control, messages)).toBeNull();
  });

  it('should share one message between min and max length', () => {
    const control = new FormControl('x'.repeat(60), Validators.maxLength(50));

    expect(firstValidationMessage(control, VALIDATION_MESSAGES.title)).toBe(
      'validation.title.length'
    );
  });
});
