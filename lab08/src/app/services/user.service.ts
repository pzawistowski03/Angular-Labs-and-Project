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

  constructor() {
    this.loadUsers()
  }

  getUsers(): User[] {
    return this.users;
  }

  private saveUsers(): void {
    localStorage.setItem(this.usersKey, JSON.stringify(this.users))
  }

  addUser(user: User) {
      const newUser: User = {
        id: Math.random().toString(36).substring(2, 9) + '-' + Date.now(),
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        addresses: user.addresses
      }
      this.users.push(newUser)
      this.saveUsers()
  }

  deleteUser(id: string) {
    this.users = this.users.filter(user => user.id !== id)
    this.saveUsers()
  }

  private loadUsers(): void {
    const users = localStorage.getItem(this.usersKey)
    if (users) {
      this.users = JSON.parse(users)
    }
  }

  deleteAddress(id: string, addrIndex: number) {
    const users = this.users;
    const updatedUsers = users.map((user) => {
      if(id === user.id) {
        return {
          ...user,
          addresses: user.addresses.filter((x, index) => index !== addrIndex)
        }
      };
      return user
    })
    this.users = updatedUsers;
    this.saveUsers();
  }
}
