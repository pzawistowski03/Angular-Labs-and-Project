import { Component } from '@angular/core';
import { AuthService } from '../servies/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  constructor(protected authService: AuthService, private router: Router) {}

  toggleLogin(): void {
    if (this.authService.isLoggedIn()) {
      this.authService.logout();
    } else {
      this.authService.login();
    }
    this.router.navigate([this.authService.isLoggedIn() ? '/profile' : '/home']);
  }

  sendReq(): void {
    this.authService.sendReq()
  }
}
