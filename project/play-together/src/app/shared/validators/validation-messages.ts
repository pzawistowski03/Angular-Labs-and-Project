import { AbstractControl } from '@angular/forms';
import { LIMITS } from './limits';

export type MessageParams = Readonly<Record<string, number>>;

export interface ValidationMessage {
  readonly key: string;
  readonly params?: MessageParams;
}

export type ValidationMessages = Readonly<Record<string, ValidationMessage>>;

function message(key: string, params?: MessageParams): ValidationMessage {
  return { key, params };
}

export function firstValidationMessage(
  control: AbstractControl | null,
  messages: ValidationMessages
): ValidationMessage | null {
  const errors = control?.errors;
  if (!errors) {
    return null;
  }
  const code = Object.keys(messages).find((name) => name in errors);

  return code ? messages[code] : null;
}

export const VALIDATION_MESSAGES = {
  title: {
    required: message('validation.title.required'),
    minlength: message('validation.title.length', LIMITS.title),
    maxlength: message('validation.title.length', LIMITS.title),
  },
  content: {
    required: message('validation.content.required'),
    minlength: message('validation.content.length', LIMITS.content),
    maxlength: message('validation.content.length', LIMITS.content),
  },
  minimumAge: {
    required: message('validation.age.required'),
    max: message('validation.age.max', LIMITS.age),
    min: message('validation.age.min', LIMITS.age),
  },
  firstName: {
    required: message('validation.firstName.required'),
    minlength: message('validation.firstName.length', LIMITS.name),
    maxlength: message('validation.firstName.length', LIMITS.name),
    pattern: message('validation.firstName.pattern'),
  },
  lastName: {
    required: message('validation.lastName.required'),
    minlength: message('validation.lastName.length', LIMITS.name),
    maxlength: message('validation.lastName.length', LIMITS.name),
    pattern: message('validation.lastName.pattern'),
  },
  username: {
    required: message('validation.username.required'),
    minlength: message('validation.username.length', LIMITS.username),
    maxlength: message('validation.username.length', LIMITS.username),
    pattern: message('validation.username.pattern'),
  },
  email: {
    required: message('validation.email.required'),
    email: message('validation.email.invalid'),
  },
  loginPassword: {
    required: message('validation.password.required'),
    minlength: message('validation.password.length', LIMITS.password),
    maxlength: message('validation.password.length', LIMITS.password),
  },
  newPassword: {
    required: message('validation.password.required'),
    minlength: message('validation.password.length', LIMITS.password),
    maxlength: message('validation.password.length', LIMITS.password),
    pattern: message('validation.password.pattern'),
  },
  confirmPassword: {
    required: message('validation.confirmPassword.required'),
    minlength: message('validation.password.length', LIMITS.password),
    maxlength: message('validation.password.length', LIMITS.password),
    isEqual: message('validation.confirmPassword.mismatch'),
  },
} satisfies Record<string, ValidationMessages>;
