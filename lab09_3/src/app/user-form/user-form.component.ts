import { Component } from '@angular/core';
import { CurrentUserService, User } from '../services/current-user.service';
import { FormGroup, Validators, FormControl, ReactiveFormsModule } from '@angular/forms';

export interface UserForm {
  firstName: FormControl<string | null>;
  lastName: FormControl<string | null>;
  email: FormControl<string | null>;
}

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss',
})


export class UserFormComponent {

  constructor(private currentUserService: CurrentUserService) {

  }

  userForm: FormGroup<UserForm> = new FormGroup(
    {
      firstName: new FormControl('', [
        Validators.required,
        Validators.minLength(3)
      ]),
      lastName: new FormControl('', [
        Validators.required,
        Validators.minLength(3)
      ]),
      email: new FormControl('', [Validators.email, Validators.required]),
    }
  )
  saveForm(): void {
    this.currentUserService.updateUser(this.userForm.value as User)
  }
}
