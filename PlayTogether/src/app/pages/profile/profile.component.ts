import { Component } from '@angular/core';
import { UserFormComponent } from '../../shared/components/user-form/user-form.component';
import { CardComponent } from '../../shared/components/card/card.component';
import { DeleteUserComponent } from './components/delete-user/delete-user.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-profile',
  imports: [
    UserFormComponent,
    CardComponent,
    DeleteUserComponent,
    TranslatePipe,
  ],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
  styles: [
    `
      :host {
        flex: 1;
      }
    `,
  ],
})
export class ProfileComponent {}
