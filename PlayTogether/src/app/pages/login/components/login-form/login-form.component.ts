import { Component } from '@angular/core';
import {
  FormControl,
  Validators,
  FormGroup,
  ReactiveFormsModule,
} from '@angular/forms';
import * as AuthActions from '../../../../store/auth/auth.actions';
import { FormButtonComponent } from '../../../../shared/components/form-button/form-button.component';
import { Store } from '@ngrx/store';
import { selectError } from '../../../../store/auth/auth.selector';
import { Observable } from 'rxjs';
import { AsyncPipe, NgClass } from '@angular/common';

interface LoginForm {
  readonly email: FormControl<string | null>;
  readonly password: FormControl<string | null>;
}

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [NgClass, FormButtonComponent, AsyncPipe, ReactiveFormsModule],
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.scss',
})
export class LoginFormComponent {
  protected error$: Observable<string | null>;
  public constructor(private store: Store) {
    this.error$ = this.store.select(selectError);
  }

  protected loginForm: FormGroup<LoginForm> = new FormGroup<LoginForm>({
    email: new FormControl('', {
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', {
      validators: [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(50),
      ],
    }),
  });

  protected get emailIsInvalid(): boolean {
    return this.isFieldInvalid('email');
  }

  protected get emailErrors(): string | null {
    const emailCotnrol = this.loginForm.controls.email;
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
    return this.isFieldInvalid('password');
  }

  protected get passwordErrors(): string | null {
    const passwordControl = this.loginForm.controls.password;
    if (passwordControl.errors) {
      if (passwordControl.errors['required']) {
        return 'Password is required.';
      }
      if (
        passwordControl.errors['minlength'] ||
        passwordControl.errors['maxlength']
      ) {
        return `Must have 8 - 50 characters.`;
      }
    }

    return null;
  }

  protected isFieldInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);

    return !!field && field.touched && field.invalid && field.dirty;
  }

  protected onSubmit(): void {
    if (this.loginForm.valid) {
      this.store.dispatch(
        AuthActions.login({
          credentials: {
            email: this.loginForm.value.email!,
            password: this.loginForm.value.password!,
          },
        })
      );
    }
  }
}
