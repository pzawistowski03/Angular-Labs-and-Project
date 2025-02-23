import { Component, OnDestroy, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FormButtonComponent } from '../form-button/form-button.component';
import { AsyncPipe } from '@angular/common';
import { Observable, Subscription } from 'rxjs';
import { Store } from '@ngrx/store';
import { AppState } from '../../../store/auth';
import { selectError, selectUser } from '../../../store/auth/auth.selector';
import { confirmPassword } from '../../validators/confirm-password.validator';
import { PASSWORD_PATTERN } from '../../validators/password.validator';
import * as AuthActions from '../../../store/auth/auth.actions';
import { UserCredentials } from '../../../features/dto/auth.model';
import { TranslatePipe } from '@ngx-translate/core';
import { toErrorKey, toErrorParams } from '../../../i18n/error-keys';
import { FormFieldComponent } from '../form-field/form-field.component';
import { LIMITS } from '../../validators/limits';
import { VALIDATION_MESSAGES } from '../../validators/validation-messages';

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
    FormFieldComponent,
    AsyncPipe,
  ],
  templateUrl: './user-form.component.html',
})
export class UserFormComponent implements OnInit, OnDestroy {
  protected error$!: Observable<string | null>;
  protected readonly errorKey: (code: string | null) => string = toErrorKey;
  protected readonly errorParams = toErrorParams;
  protected readonly messages = VALIDATION_MESSAGES;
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
        Validators.minLength(LIMITS.name.min),
        Validators.maxLength(LIMITS.name.max),
        Validators.pattern(
          /^[a-zA-Z\xC0-\uFFFF]+([ \-']{0,1}[a-zA-Z\xC0-\uFFFF]+){0,2}[.]{0,1}$/
        ),
      ],
    }),
    lastName: new FormControl('', {
      validators: [
        Validators.required,
        Validators.minLength(LIMITS.name.min),
        Validators.maxLength(LIMITS.name.max),
        Validators.pattern(
          /^[a-zA-Z\xC0-\uFFFF]+([ \-']{0,1}[a-zA-Z\xC0-\uFFFF]+){0,2}[.]{0,1}$/
        ),
      ],
    }),
    username: new FormControl('', {
      validators: [
        Validators.required,
        Validators.minLength(LIMITS.username.min),
        Validators.maxLength(LIMITS.username.max),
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
          Validators.minLength(LIMITS.password.min),
          Validators.maxLength(LIMITS.password.max),
          Validators.pattern(PASSWORD_PATTERN),
        ],
      }),
      confirmPassword: new FormControl('', {
        validators: [
          Validators.required,
          Validators.minLength(LIMITS.password.min),
          Validators.maxLength(LIMITS.password.max),
          confirmPassword('password'),
        ],
      }),
    }),
  });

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
}
