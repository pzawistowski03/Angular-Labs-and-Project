import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function mustMatch(
  firstControl: string,
  secondControl: string
): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    return control.get(firstControl)?.value ===
      control.get(secondControl)?.value
      ? null
      : { isEqual: true };
  };
}
