import { Component, Input, Output, EventEmitter } from '@angular/core';
import { EditPerson, Person } from '../app.component';
import { AbstractControl, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent {
  minBirthYear = new Date().getFullYear() - 100;
  maxBirthYear = new Date().getFullYear();
  @Input() people: Person[] = [];

  editingPersonId: string | null = null;
  @Output() removePerson = new EventEmitter<string>();
  @Output() editPerson = new EventEmitter<{
    personId: string;
    updatedPerson: EditPerson;
  }>();

  handleRemovePerson(personId: string) {
    this.removePerson.emit(personId);
  }

  editForm(personId: string) {
    this.editingPersonId = this.editingPersonId === personId ? null : personId;
  }

  handleEditUser(personId: string, updatedPerson: EditPerson) {
    this.editPerson.emit({ personId, updatedPerson });
    this.editingPersonId = null;
  }

  firstNameErrorMessage(firstNameControl: AbstractControl): string | null {
    const err = firstNameControl.errors
    if (err) {
      if (err['required']) 
        return 'Imię jest wymagane'
      if (err['pattern']) {
        return 'Imię musi zaczynać się wielką literą';
      }
      if (err['minlength']) {
        return 'Imię musi mieć co najmniej 3 znaki';
      }
    }
    return null;
  }

  lastNameErrorMessage(lastNameControl: AbstractControl): string | null {
    const err = lastNameControl.errors;
    if (err) {
        if (err['required']) 
            return 'Nazwisko jest wymagane';
        if (err['pattern']) 
            return 'Nazwisko musi zaczynać się wielką literą';
        if (err['minlength']) 
            return 'Nazwisko musi mieć co najmniej 3 znaki';
    }
    return null;
}

phoneNumberErrorMessage(phoneNumberControl: AbstractControl): string | null {
  const err = phoneNumberControl.errors;
  if (err) {
      if (err['required']) 
          return 'Numer telefonu jest wymagany';
      if (err['pattern']) 
          return 'Numer telefonu musi składać się z 9 cyfr';
  }
  return null;
}

birthYearErrorMessage(birthYearControl: AbstractControl): string | null {
  const err = birthYearControl.errors;
  if (err) {
      if (err['required']) 
          return 'Rok urodzenia jest wymagany';
      if (err['min']) 
          return `Rok urodzenia nie może być wcześniejszy niż ${this.minBirthYear}`;
      if (err['max']) 
          return `Rok urodzenia nie może być późniejszy niż ${this.maxBirthYear}`;
  }
  return null;
}

streetErrorMessage(streetControl: AbstractControl): string | null {
  const err = streetControl.errors;
  if (err) {
      if (err['required']) 
          return 'Ulica jest wymagana';
      if (err['minlength']) 
          return 'Ulica musi mieć co najmniej 3 znaki';
  }
  return null;
}

houseNumberErrorMessage(houseNumberControl: AbstractControl): string | null {
  const err = houseNumberControl.errors;
  if (err) {
      if (err['required']) 
          return 'Numer domu jest wymagany';
  }
  return null;
}

postalCodeErrorMessage(postalCodeControl: AbstractControl): string | null {
  const err = postalCodeControl.errors;
  if (err) {
      if (err['required']) 
          return 'Kod pocztowy jest wymagany';
      if (err['pattern']) 
          return 'Kod pocztowy musi mieć format 00-000';
  }
  return null;
}

cityErrorMessage(cityControl: AbstractControl): string | null {
  const err = cityControl.errors;
  if (err) {
      if (err['required']) 
          return 'Miejscowość jest wymagana';
      if (err['minlength']) 
          return 'Miejscowość musi mieć co najmniej 3 znaki';
  }
  return null;
}
}
