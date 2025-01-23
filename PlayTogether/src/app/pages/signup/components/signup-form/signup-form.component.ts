import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import * as AuthActions from '../../../../store/auth/auth.actions';
import { confirmPassword } from '../../../../shared/validators/confirm-password.validator';
import { FormButtonComponent } from '../../../../shared/components/form-button/form-button.component';
import { AsyncPipe, NgClass } from '@angular/common';
import { Store } from '@ngrx/store';
import { selectError } from '../../../../store/auth/auth.selector';
import { Observable } from 'rxjs';
interface SignupForm {
  readonly firstName: FormControl<string | null>;
  readonly lastName: FormControl<string | null>;
  readonly username: FormControl<string | null>;
  readonly email: FormControl<string | null>;
  readonly passwordGroup: FormGroup<PasswordsForm>;
}

interface PasswordsForm {
  readonly password: FormControl<string | null>;
  readonly confirmPassword: FormControl<string | null>;
}

@Component({
  selector: 'app-signup-form',
  standalone: true,
  imports: [ReactiveFormsModule, FormButtonComponent, NgClass, AsyncPipe],
  templateUrl: './signup-form.component.html',
  styleUrl: './signup-form.component.scss',
})
export class SignupFormComponent {
  protected error$: Observable<string | null>;

  public constructor(private store: Store) {
    this.error$ = this.store.select(selectError);
  }

  protected signupForm: FormGroup<SignupForm> = new FormGroup<SignupForm>({
    firstName: new FormControl('', {
      validators: [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(25),
        Validators.pattern(
          /^[a-zA-Z\xC0-\uFFFF]+([ \-']{0,1}[a-zA-Z\xC0-\uFFFF]+){0,2}[.]{0,1}$/
        ),
      ],
    }),
    lastName: new FormControl('', {
      validators: [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(25),
        Validators.pattern(
          /^[a-zA-Z\xC0-\uFFFF]+([ \-']{0,1}[a-zA-Z\xC0-\uFFFF]+){0,2}[.]{0,1}$/
        ),
      ],
    }),
    username: new FormControl('', {
      validators: [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(25),
        Validators.pattern(/^[A-Za-z][A-Za-z0-9]*$/),
      ],
    }),
    email: new FormControl('', {
      validators: [Validators.required, Validators.email],
    }),
    passwordGroup: new FormGroup<PasswordsForm>({
      password: new FormControl('', {
        validators: [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(50),
        ],
      }),
      confirmPassword: new FormControl('', {
        validators: [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(50),
          confirmPassword('password', 'confirmPassword'),
        ],
      }),
    }),
  });

  protected get firstNameIsInvalid(): boolean {
    return this.isFieldInvalid('firstName');
  }

  protected get firstNameErrors(): string | null {
    const firstNameControl = this.signupForm.controls.firstName;
    if (firstNameControl.errors) {
      if (firstNameControl.errors['required']) {
        return 'First name is required.';
      }
      if (
        firstNameControl.errors['minlength'] ||
        firstNameControl.errors['maxlength']
      ) {
        return `Must have 2 - 25 characters.`;
      }
      if (firstNameControl.errors['pattern']) {
        return 'Must contain letters only.';
      }
    }

    return null;
  }

  protected get lastNameIsInvalid(): boolean {
    return this.isFieldInvalid('lastName');
  }

  protected get lastNameErrors(): string | null {
    const lastNameControl = this.signupForm.controls.lastName;
    if (lastNameControl.errors) {
      if (lastNameControl.errors['required']) {
        return 'Last name is required.';
      }
      if (
        lastNameControl.errors['minlength'] ||
        lastNameControl.errors['maxlength']
      ) {
        return `Must have 2 - 25 characters.`;
      }
      if (lastNameControl.errors['pattern']) {
        return 'Must contain letters only.';
      }
    }

    return null;
  }

  protected get usernameIsInvalid(): boolean {
    return this.isFieldInvalid('username');
  }

  protected get usernameErrors(): string | null {
    const usernameControl = this.signupForm.controls.username;
    if (usernameControl.errors) {
      if (usernameControl.errors['required']) {
        return 'Username is required.';
      }
      if (
        usernameControl.errors['minlength'] ||
        usernameControl.errors['maxlength']
      ) {
        return `Must have 8 - 25 characters.`;
      }
      if (usernameControl.errors['pattern']) {
        return 'Must contain letters and digitals only.';
      }
    }

    return null;
  }

  protected get emailIsInvalid(): boolean {
    return this.isFieldInvalid('email');
  }

  protected get emailErrors(): string | null {
    const emailCotnrol = this.signupForm.controls.email;
    if (emailCotnrol.errors) {
      if (emailCotnrol.errors['required']) {
        return 'Email is required.';
      }
      if (emailCotnrol.errors['email']) {
        return 'Email is not valid.';
      }
    }

    return null;
  }

  protected get passwordIsInvalid(): boolean {
    return this.isFieldInvalid('passwordGroup.password');
  }

  protected get passwordErrors(): string | null {
    const passwordErrors =
      this.signupForm.controls.passwordGroup.get('password');
    if (passwordErrors?.errors) {
      if (passwordErrors.errors['required']) {
        return 'Password is required.';
      }
      if (
        passwordErrors.errors['minlength'] ||
        passwordErrors.errors['maxlength']
      ) {
        return `Must have 8 - 50 characters.`;
      }
    }

    return null;
  }

  protected get confirmPasswordIsInvalid(): boolean {
    return this.isFieldInvalid('passwordGroup.confirmPassword');
  }

  protected get confirmPasswordErrors(): string | null {
    const confirmPasswordErrors =
      this.signupForm.controls.passwordGroup.get('confirmPassword');
    if (confirmPasswordErrors?.errors) {
      if (confirmPasswordErrors.errors['required']) {
        return 'Password is required.';
      }
      if (
        confirmPasswordErrors.errors['minlength'] ||
        confirmPasswordErrors.errors['maxlength']
      ) {
        return `Must have 8 - 50 characters.`;
      }
      if (confirmPasswordErrors.errors['isEqual']) {
        return 'Passwords do not match.';
      }
    }

    return null;
  }

  protected onSubmit(): void {
    if (this.signupForm.valid) {
      this.store.dispatch(
        AuthActions.register({
          credentials: {
            firstName: this.signupForm.value.firstName!,
            lastName: this.signupForm.value.lastName!,
            username: this.signupForm.value.username!,
            email: this.signupForm.value.email!,
            password: this.signupForm.value.passwordGroup?.password as string,
          },
        })
      );
    }
  }

  protected isFieldInvalid(fieldName: string): boolean {
    const field = this.signupForm.get(fieldName);

    return !!field && field.touched && field.invalid && field.dirty;
  }
}
