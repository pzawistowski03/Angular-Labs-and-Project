import { Component } from '@angular/core';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { CardComponent } from '../../shared/components/card/card.component';
import { LoginFormComponent } from './components/login-form/login-form.component';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  imports: [
    ButtonComponent,
    CardComponent,
    LoginFormComponent,
    NavbarComponent,
    TranslatePipe,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {}
