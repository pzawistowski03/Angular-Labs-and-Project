import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Person } from '../app.component';
@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss'
})
export class UserFormComponent {
  @Output() addPerson = new EventEmitter<Person>();

  public person: Person = {
    id: "",
    firstName: "",
    lastName: "",
    phone: "",
    birth: "",
    street: "",
    postCode : "1",
    homeNumber: "",
    home2Number: "",
    city: ""
  }

  handleAdd(form: NgForm): void {
    console.log(form);
    this.addPerson.emit(this.person);

    this.person.id = ""
    this.person.firstName = ""
    this.person.lastName = ""
  }

}
