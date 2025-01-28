import { Component } from '@angular/core';
import { CardComponent } from '../../shared/components/card/card.component';
import { LogoComponent } from '../../shared/components/logo/logo.component';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { UserFormComponent } from '../../shared/components/user-form/user-form.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-signup',
  imports: [
    CardComponent,
    LogoComponent,
    ButtonComponent,
    UserFormComponent,
    TranslatePipe,
  ],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss',
})
export class SignupComponent {}
