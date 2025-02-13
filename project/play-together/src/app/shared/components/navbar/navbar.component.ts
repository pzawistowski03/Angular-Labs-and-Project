import { Component, OnInit } from '@angular/core';
import { LogoComponent } from './../logo/logo.component';
import { Store } from '@ngrx/store';
import { selectToken, selectUser } from '../../../store/auth/auth.selector';
import { Observable, map, take } from 'rxjs';
import { AsyncPipe, NgClass } from '@angular/common';
import * as AuthActions from '../../../store/auth/auth.actions';
import { ToggleThemeButtonComponent } from '../toggle-theme-button/toggle-theme-button.component';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ToggleLanguageButtonComponent } from '../toggle-language-button/toggle-language-button.component';
@Component({
  selector: 'app-navbar',
  imports: [
    LogoComponent,
    AsyncPipe,
    ToggleThemeButtonComponent,
    NgClass,
    TranslatePipe,
    ToggleLanguageButtonComponent,
    RouterLink,
    RouterLinkActive,
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit {
  protected isAuthenticated$!: Observable<boolean>;
  protected username$!: Observable<string | undefined>;
  public constructor(private store: Store) {}
  protected isVisible: boolean = false;
  public ngOnInit(): void {
    this.username$ = this.store
      .select(selectUser)
      .pipe(map((user) => user?.username));

    this.isAuthenticated$ = this.store.select(selectToken).pipe(
      take(1),
      map((token) => !!token)
    );
  }

  protected onClick(): void {
    this.store.dispatch(AuthActions.logout());
  }

  protected toggleList(): void {
    this.isVisible = !this.isVisible;
  }
}
