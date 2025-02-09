import { Component } from '@angular/core';
import { UserService, User } from '../services/user.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent {


  constructor(
    private userService: UserService
  ) {}

  get users(): User[] {
    return this.userService.getUsers();
  }

  deleteUser(id: string) {
    this.userService.deleteUser(id);  
  }

  deleteAddress(id: string, addrIndex: number) {
    this.userService.deleteAddress(id, addrIndex);
  }
}
