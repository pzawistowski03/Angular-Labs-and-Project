import { FormControl, FormGroup } from '@angular/forms';
import { confirmPassword } from './confirm-password.validator';
import { PASSWORD_PATTERN } from './password.validator';

describe('confirmPassword', () => {
  function createGroup(): FormGroup<{
    password: FormControl<string | null>;
    confirm: FormControl<string | null>;
  }> {
    return new FormGroup({
      password: new FormControl(''),
      confirm: new FormControl('', [confirmPassword('password')]),
    });
  }

  it('should accept matching values', () => {
    const group = createGroup();

    group.setValue({ password: 'Abcdef1!', confirm: 'Abcdef1!' });

    expect(group.controls.confirm.errors).toBeNull();
  });

  it('should report a mismatch', () => {
    const group = createGroup();

    group.setValue({ password: 'Abcdef1!', confirm: 'Abcdef1?' });

    expect(group.controls.confirm.errors).toEqual({ isEqual: true });
  });

  it('should recheck the confirmation when the password changes', () => {
    const group = createGroup();
    group.setValue({ password: 'Abcdef1!', confirm: 'Abcdef1!' });

    group.controls.password.setValue('Different1!');
    group.controls.confirm.updateValueAndValidity();

    expect(group.controls.confirm.errors).toEqual({ isEqual: true });
  });

  it('should keep other validation errors on the control', () => {
    const control = new FormControl('', [confirmPassword('password')]);
    const group = new FormGroup({
      password: new FormControl(''),
      confirm: control,
    });
    control.addValidators((c) => (c.value ? null : { required: true }));
    control.updateValueAndValidity();

    expect(group.controls.confirm.errors).toEqual({ required: true });
  });

  it('should ignore controls that are not part of a group', () => {
    expect(
      new FormControl('x', [confirmPassword('password')]).errors
    ).toBeNull();
  });
});

describe('PASSWORD_PATTERN', () => {
  it('should require lowercase, uppercase, digit and a special character', () => {
    expect(PASSWORD_PATTERN.test('Abcdef1!')).toBeTrue();
    expect(PASSWORD_PATTERN.test('abcdef1!')).toBeFalse();
    expect(PASSWORD_PATTERN.test('ABCDEF1!')).toBeFalse();
    expect(PASSWORD_PATTERN.test('Abcdefg!')).toBeFalse();
    expect(PASSWORD_PATTERN.test('Abcdefg1')).toBeFalse();
  });
});
