import { Component } from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { User, UserService } from '../services/user.service';

export interface UserForm {
  firstName: FormControl<string | null>;
  lastName: FormControl<string | null>;
  email: FormControl<string | null>;
  addresses: FormArray<FormGroup<AddressForm>>
}

interface AddressForm {
  street: FormControl<string | null>
  city: FormControl<string | null>
  postalCode: FormControl<string | null>
}

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss'
})

export class UserFormComponent {

  constructor(private userService: UserService) {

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
      addresses: new FormArray<FormGroup<AddressForm>>([], Validators.required)
    }
  )

  get addresses() {
    return this.userForm.controls.addresses as FormArray<FormGroup<AddressForm>>
  }


  addAddresses(): void {
    this.userForm.controls.addresses.push(
      new FormGroup<AddressForm>({
        street: new FormControl<string | null>('', Validators.required),
        city: new FormControl<string | null>('', Validators.required),
        postalCode: new FormControl<string | null>('', [Validators.required, Validators.pattern(/^[0-9]{2}-[0-9]{3}$/)])
      })
    );
  }

  saveForm(): void {
    console.log(this.userForm);
    this.userService.addUser(this.userForm.value as User)
  }



}
