import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function confirmPassword(
  firstControl: string,
  secondControl: string
): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const formGroup = control.parent;
    if (!formGroup) {
      return null;
    }

    const first = formGroup.get(firstControl);
    const second = formGroup.get(secondControl);

    if (!first || !second) {
      return null;
    }

    if (first.value !== second.value) {
      second.setErrors({ isEqual: true });

      return { isEqual: true };
    }

    second.setErrors(null);

    return null;
  };
}
