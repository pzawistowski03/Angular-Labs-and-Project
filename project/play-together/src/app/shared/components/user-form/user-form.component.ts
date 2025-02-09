import { Component, OnDestroy, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FormButtonComponent } from '../form-button/form-button.component';
import { AsyncPipe, NgClass } from '@angular/common';
import { Observable, Subscription } from 'rxjs';
import { Store } from '@ngrx/store';
import { AppState } from '../../../store/auth';
import { selectError, selectUser } from '../../../store/auth/auth.selector';
import { confirmPassword } from '../../validators/confirm-password.validator';
import * as AuthActions from '../../../store/auth/auth.actions';
import { UserCredentials } from '../../../features/dto/auth.model';
import { TranslatePipe } from '@ngx-translate/core';

interface UserForm {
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
  selector: 'app-user-form',
  imports: [
    ReactiveFormsModule,
    FormButtonComponent,
    TranslatePipe,
    NgClass,
    AsyncPipe,
  ],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss',
})
export class UserFormComponent implements OnInit, OnDestroy {
  protected error$!: Observable<string | null>;
  protected user: UserCredentials | null = null;
  private userSubscription!: Subscription;

  public constructor(private store: Store<AppState>) {}

  public ngOnInit(): void {
    this.error$ = this.store.select(selectError);

    this.userSubscription = this.store.select(selectUser).subscribe((user) => {
      this.user = user;
      if (user) {
        this.userForm.patchValue({
          firstName: user.firstName,
          lastName: user.lastName,
          username: user.username,
          email: user.email,
          passwordGroup: {
            password: '',
            confirmPassword: '',
          },
        });
      }
    });
  }

  public ngOnDestroy(): void {
    this.userSubscription.unsubscribe();
  }

  protected userForm: FormGroup<UserForm> = new FormGroup<UserForm>({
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

  protected get firstNameErrors(): string | null {
    const firstNameControl = this.userForm.controls.firstName;
    if (firstNameControl.errors) {
      if (firstNameControl.errors['required']) {
        return 'SIGN_UP.FORM.FIRST_NAME_REQUIRED';
      }
      if (
        firstNameControl.errors['minlength'] ||
        firstNameControl.errors['maxlength']
      ) {
        return `SIGN_UP.FORM.FIRST_NAME_LENGTH`;
      }
      if (firstNameControl.errors['pattern']) {
        return 'SIGN_UP.FORM.FIRST_NAME_PATTERN';
      }
    }

    return null;
  }

  protected get lastNameErrors(): string | null {
    const lastNameControl = this.userForm.controls.lastName;
    if (lastNameControl.errors) {
      if (lastNameControl.errors['required']) {
        return 'SIGN_UP.FORM.LAST_NAME_REQUIRED';
      }
      if (
        lastNameControl.errors['minlength'] ||
        lastNameControl.errors['maxlength']
      ) {
        return `SIGN_UP.FORM.LAST_NAME_LENGTH`;
      }
      if (lastNameControl.errors['pattern']) {
        return 'SIGN_UP.FORM.LAST_NAME_PATTERN';
      }
    }

    return null;
  }

  protected get usernameErrors(): string | null {
    const usernameControl = this.userForm.controls.username;
    if (usernameControl.errors) {
      if (usernameControl.errors['required']) {
        return 'SIGN_UP.FORM.USERNAME_REQUIRED';
      }
      if (
        usernameControl.errors['minlength'] ||
        usernameControl.errors['maxlength']
      ) {
        return `SIGN_UP.FORM.USERNAME_LENGTH`;
      }
      if (usernameControl.errors['pattern']) {
        return 'SIGN_UP.FORM.USERNAME_PATTERN';
      }
    }

    return null;
  }

  protected get emailErrors(): string | null {
    const emailControl = this.userForm.controls.email;
    if (emailControl.errors) {
      if (emailControl.errors['required']) {
        return 'SIGN_UP.FORM.EMAIL_REQUIRED';
      }
      if (emailControl.errors['email']) {
        return 'SIGN_UP.FORM.EMAIL_INVALID';
      }
    }

    return null;
  }

  protected get passwordErrors(): string | null {
    const passwordErrors = this.userForm.controls.passwordGroup.get('password');
    if (passwordErrors?.errors) {
      if (passwordErrors.errors['required']) {
        return 'SIGN_UP.FORM.PASSWORD_REQUIRED';
      }
      if (
        passwordErrors.errors['minlength'] ||
        passwordErrors.errors['maxlength']
      ) {
        return 'SIGN_UP.FORM.PASSWORD_LENGTH';
      }
    }

    return null;
  }

  protected get confirmPasswordErrors(): string | null {
    const confirmPasswordErrors =
      this.userForm.controls.passwordGroup.get('confirmPassword');
    if (confirmPasswordErrors?.errors) {
      if (confirmPasswordErrors.errors['required']) {
        return 'SIGN_UP.FORM.CONFIRM_PASSWORD_REQUIRED';
      }
      if (
        confirmPasswordErrors.errors['minlength'] ||
        confirmPasswordErrors.errors['maxlength']
      ) {
        return 'SIGN_UP.FORM.PASSWORD_LENGTH';
      }
      if (confirmPasswordErrors.errors['isEqual']) {
        return 'SIGN_UP.FORM.CONFIRM_PASSWORD_MATCH';
      }
    }

    return null;
  }

  protected onSubmit(): void {
    if (this.userForm.valid) {
      if (this.user) {
        this.store.dispatch(
          AuthActions.updateUser({
            credentials: {
              firstName: this.userForm.value.firstName!,
              lastName: this.userForm.value.lastName!,
              username: this.userForm.value.username!,
              email: this.userForm.value.email!,
              password: this.userForm.value.passwordGroup?.password as string,
            },
          })
        );
        this.userForm.reset();
      } else {
        this.store.dispatch(
          AuthActions.register({
            credentials: {
              firstName: this.userForm.value.firstName!,
              lastName: this.userForm.value.lastName!,
              username: this.userForm.value.username!,
              email: this.userForm.value.email!,
              password: this.userForm.value.passwordGroup?.password as string,
            },
          })
        );
      }
    }
  }

  protected isFieldInvalid(fieldName: string): boolean {
    const field = this.userForm.get(fieldName);

    return !!field && field.touched && field.invalid && field.dirty;
  }
}
