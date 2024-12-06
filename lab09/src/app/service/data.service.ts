import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Adult, Child } from '../app.component';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private delay = Math.random() * 2000;
  constructor() { }

  getUser(): Observable<Adult[]> {
    const users: Adult[] = [
      { id: 1, firstName: 'Jan', lastName: 'Kowalski', job: 'Programista' },
      { id: 2, firstName: 'Anna', lastName: 'Nowak', job: 'Lekarz' },
      { id: 3, firstName: 'Piotr', lastName: 'Wójcik', job: 'Nauczyciel' }
    ];
    return of(users).pipe(
      delay(this.delay)
    );
  }

  getChild(): Observable<Child[]> {
    const children: Child[] = [
      { id: 4, firstName: 'Kacper', lastName: 'Kowalski' },
      { id: 5, firstName: 'Zuzanna', lastName: 'Nowak' },
      { id: 6, firstName: 'Oskar', lastName: 'Wójcik' }
    ];

    return of(children).pipe(
      delay(this.delay)
    )
  }

}
