import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface User {
  firstName: string;
  lastName: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class CurrentUserService {
  private userSubject = new BehaviorSubject<User>({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com'
  });

  user$ = this.userSubject.asObservable();

  updateUser(user: User) {
    const currentUser = this.userSubject.getValue();
    this.userSubject.next({ ...currentUser, ...user });
  }

  getCurrentUser(): User {
    return this.userSubject.getValue();
  }
}
