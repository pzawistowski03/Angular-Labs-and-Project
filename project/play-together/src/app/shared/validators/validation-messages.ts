import { AbstractControl } from '@angular/forms';

export type ValidationMessages = Record<string, string>;

export function firstValidationMessage(
  control: AbstractControl | null,
  messages: ValidationMessages
): string | null {
  const errors = control?.errors;
  if (!errors) {
    return null;
  }
  const code = Object.keys(messages).find((name) => name in errors);

  return code ? messages[code] : null;
}

export const VALIDATION_MESSAGES = {
  title: {
    required: 'validation.title.required',
    minlength: 'validation.title.length',
    maxlength: 'validation.title.length',
  },
  content: {
    required: 'validation.content.required',
    minlength: 'validation.content.length',
    maxlength: 'validation.content.length',
  },
  minimumAge: {
    required: 'validation.age.required',
    max: 'validation.age.max',
    min: 'validation.age.min',
  },
  firstName: {
    required: 'validation.firstName.required',
    minlength: 'validation.firstName.length',
    maxlength: 'validation.firstName.length',
    pattern: 'validation.firstName.pattern',
  },
  lastName: {
    required: 'validation.lastName.required',
    minlength: 'validation.lastName.length',
    maxlength: 'validation.lastName.length',
    pattern: 'validation.lastName.pattern',
  },
  username: {
    required: 'validation.username.required',
    minlength: 'validation.username.length',
    maxlength: 'validation.username.length',
    pattern: 'validation.username.pattern',
  },
  email: {
    required: 'validation.email.required',
    email: 'validation.email.invalid',
  },
  loginPassword: {
    required: 'validation.password.required',
    minlength: 'validation.password.length',
    maxlength: 'validation.password.length',
  },
  newPassword: {
    required: 'validation.password.required',
    minlength: 'validation.password.length',
    maxlength: 'validation.password.length',
    pattern: 'validation.password.pattern',
  },
  confirmPassword: {
    required: 'validation.confirmPassword.required',
    minlength: 'validation.password.length',
    maxlength: 'validation.password.length',
    isEqual: 'validation.confirmPassword.mismatch',
  },
} satisfies Record<string, ValidationMessages>;
