import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserListComponent } from './user-list/user-list.component';
import { UserFormComponent } from './user-form/user-form.component';

export interface Person {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  birth: string;
  street: string;
  postCode: string;
  homeNumber: string;
  home2Number: string;
  city: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, UserListComponent, UserFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'lab05';
  private example: Person = {
    id: Math.random().toString(36).substring(2, 9) + '-' + Date.now(),
    firstName: "Robercik",
    lastName: "Lewangoalski",
    phone: "999999999",
    birth: "2012",
    street: "Leśna",
    postCode: "64-965",
    home2Number: "xd2",
    homeNumber: "xd",
    city: "Okonek"
  }
  public people: Person[] = [this.example]

  addPerson(person: Person) {
    this.people.push({
      id: Math.random().toString(36).substring(2, 9) + '-' + Date.now(),
      firstName: person.firstName,
      lastName: person.lastName,
      phone: person.phone,
      birth: person.birth,
      street: person.street,
      postCode: person.postCode,
      home2Number: person.home2Number,
      homeNumber: person.homeNumber,
      city: person.city
    })
  }
}
