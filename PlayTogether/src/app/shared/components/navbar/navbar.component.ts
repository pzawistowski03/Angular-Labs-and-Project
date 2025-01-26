import { Component } from '@angular/core';
import { LogoComponent } from './../logo/logo.component';
import { Store } from '@ngrx/store';
import { selectToken, selectUser } from '../../../store/auth/auth.selector';
import { Observable, map, take } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import * as AuthActions from '../../../store/auth/auth.actions';
@Component({
  selector: 'app-navbar',
  imports: [LogoComponent, AsyncPipe],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  protected isAuthenticated$: Observable<boolean>;
  protected username$: Observable<string>;
  public constructor(private store: Store) {
    this.isAuthenticated$ = this.store.select(selectToken).pipe(
      take(1),
      map((token) => !!token)
    );

    this.username$ = this.store
      .select(selectUser)
      .pipe(map((user) => user?.username || ''));
  }

  protected onClick(): void {
    this.store.dispatch(AuthActions.logout());
  }
}
