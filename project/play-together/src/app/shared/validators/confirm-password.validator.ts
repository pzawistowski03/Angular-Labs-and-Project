import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function confirmPassword(firstControl: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const first = control.parent?.get(firstControl);

    if (!first || first.value === control.value) {
      return null;
    }

    return { isEqual: true };
  };
}
