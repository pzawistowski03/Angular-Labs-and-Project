import { Injectable } from '@angular/core';
import { UserForm } from '../user-form/user-form.component';

export interface Address {
  street: string;
  city: string;
  postalCode: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  addresses: Address[]
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private usersKey = "users"
  private users: User[] = [];

  constructor() { }

  getUsers(): User[] {
    return this.users;
  }

  private saveUsers(): void {
    localStorage.setItem(this.usersKey, JSON.stringify(this.users))
  }

  addUser(firstName: string, lastName: string, email: string, ) {

  }
}
