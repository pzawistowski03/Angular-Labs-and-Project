import { Component, OnInit } from '@angular/core';
import { DataService } from '../service/data.service';
import { tap, zip, mergeMap, toArray } from 'rxjs';
import { User } from '../app.component';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent implements OnInit {
  users: User[] = [];

  constructor(private dataSerice: DataService) {}

    ngOnInit(): void {
      zip([
        this.dataSerice.getChild(),
        this.dataSerice.getUser() 
      ]).pipe(
        mergeMap(([children, adult]) => [...children, ...adult.map(x => ({
          id: x.id,
          firstName: x.firstName,
          lastName: x.lastName
        }))]),
        toArray()
      ).subscribe({
        next: (users) => {
          this.users = users;
        },
        error: (err) => {
          console.error("katastrofa")
        }
      })
    }
}
