import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserListComponent } from './user-list/user-list.component';
import { UserFormComponent } from './user-form/user-form.component';

export interface Person {
  id: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  birthYear: string;
  street: string;
  postalCode: string;
  houseNumber: string;
  flatNumber: string | null;
  city: string;
}

export interface EditPerson {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  birthYear: string;
  street: string;
  postalCode: string;
  houseNumber: string;
  flatNumber: string | null;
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
    phoneNumber: "123456789",
    birthYear: "2012",
    street: "Leśna",
    postalCode: "64-965",
    flatNumber: "xd2",
    houseNumber: "xd",
    city: "Okonek"
  }
  public people: Person[] = [this.example]

  addPerson(person: Person) {
    this.people.push({
      id: Math.random().toString(36).substring(2, 9) + '-' + Date.now(),
      firstName: person.firstName,
      lastName: person.lastName,
      phoneNumber: person.phoneNumber,
      birthYear: person.birthYear,
      street: person.street,
      postalCode: person.postalCode,
      houseNumber: person.houseNumber,
      flatNumber: person.flatNumber,
      city: person.city
    })
  }

  removePerson(personId: string) {
    this.people = this.people.filter((person) => person.id !== personId);
  }

  editPerson({ personId, updatedPerson }: { personId: String; updatedPerson: EditPerson }) {
    this.people = this.people.map((person) => {
      return person.id === personId ? { ...person, ...updatedPerson } : person
      }
    );
  }
}
