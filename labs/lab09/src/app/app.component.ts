import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';
import { take, map, toArray, tap } from 'rxjs';
import { UserListComponent } from './user-list/user-list.component';


export interface Person {
  id: number;
  firstName: string;
  lastName: string;
}

export interface Adult extends Person {
  job: string;
}

export interface Child extends Person {}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, UserListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent{
  title = 'lab09';
  

}


