import { Component, Input } from '@angular/core';
import { Person } from '../app.component';
@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent {
  @Input() people: Person[] = [];
}
