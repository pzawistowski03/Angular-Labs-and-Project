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
import { PASSWORD_PATTERN } from '../../validators/password.validator';
import * as AuthActions from '../../../store/auth/auth.actions';
import { UserCredentials } from '../../../features/dto/auth.model';
import { TranslatePipe } from '@ngx-translate/core';
import { toErrorKey } from '../../../i18n/error-keys';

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
})
export class UserFormComponent implements OnInit, OnDestroy {
  protected error$!: Observable<string | null>;
  protected readonly errorKey: (code: string | null) => string = toErrorKey;
  protected user: UserCredentials | null = null;
  private userSubscription!: Subscription;

  public constructor(private store: Store<AppState>) {}

  public ngOnInit(): void {
    this.error$ = this.store.select(selectError);

    const passwordGroup = this.userForm.controls.passwordGroup;
    this.userSubscription =
      passwordGroup.controls.password.valueChanges.subscribe(() =>
        passwordGroup.controls.confirmPassword.updateValueAndValidity()
      );

    this.userSubscription.add(
      this.store.select(selectUser).subscribe((user) => {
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
      })
    );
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
          Validators.pattern(PASSWORD_PATTERN),
        ],
      }),
      confirmPassword: new FormControl('', {
        validators: [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(50),
          confirmPassword('password'),
        ],
      }),
    }),
  });

  protected get firstNameErrors(): string | null {
    const firstNameControl = this.userForm.controls.firstName;
    if (firstNameControl.errors) {
      if (firstNameControl.errors['required']) {
        return 'validation.firstName.required';
      }
      if (
        firstNameControl.errors['minlength'] ||
        firstNameControl.errors['maxlength']
      ) {
        return `validation.firstName.length`;
      }
      if (firstNameControl.errors['pattern']) {
        return 'validation.firstName.pattern';
      }
    }

    return null;
  }

  protected get lastNameErrors(): string | null {
    const lastNameControl = this.userForm.controls.lastName;
    if (lastNameControl.errors) {
      if (lastNameControl.errors['required']) {
        return 'validation.lastName.required';
      }
      if (
        lastNameControl.errors['minlength'] ||
        lastNameControl.errors['maxlength']
      ) {
        return `validation.lastName.length`;
      }
      if (lastNameControl.errors['pattern']) {
        return 'validation.lastName.pattern';
      }
    }

    return null;
  }

  protected get usernameErrors(): string | null {
    const usernameControl = this.userForm.controls.username;
    if (usernameControl.errors) {
      if (usernameControl.errors['required']) {
        return 'validation.username.required';
      }
      if (
        usernameControl.errors['minlength'] ||
        usernameControl.errors['maxlength']
      ) {
        return `validation.username.length`;
      }
      if (usernameControl.errors['pattern']) {
        return 'validation.username.pattern';
      }
    }

    return null;
  }

  protected get emailErrors(): string | null {
    const emailControl = this.userForm.controls.email;
    if (emailControl.errors) {
      if (emailControl.errors['required']) {
        return 'validation.email.required';
      }
      if (emailControl.errors['email']) {
        return 'validation.email.invalid';
      }
    }

    return null;
  }

  protected get passwordErrors(): string | null {
    const passwordErrors = this.userForm.controls.passwordGroup.get('password');
    if (passwordErrors?.errors) {
      if (passwordErrors.errors['required']) {
        return 'validation.password.required';
      }
      if (
        passwordErrors.errors['minlength'] ||
        passwordErrors.errors['maxlength']
      ) {
        return 'validation.password.length';
      }
      if (passwordErrors.errors['pattern']) {
        return 'validation.password.pattern';
      }
    }

    return null;
  }

  protected get confirmPasswordErrors(): string | null {
    const confirmPasswordErrors =
      this.userForm.controls.passwordGroup.get('confirmPassword');
    if (confirmPasswordErrors?.errors) {
      if (confirmPasswordErrors.errors['required']) {
        return 'validation.confirmPassword.required';
      }
      if (
        confirmPasswordErrors.errors['minlength'] ||
        confirmPasswordErrors.errors['maxlength']
      ) {
        return 'validation.password.length';
      }
      if (confirmPasswordErrors.errors['isEqual']) {
        return 'validation.confirmPassword.mismatch';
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
