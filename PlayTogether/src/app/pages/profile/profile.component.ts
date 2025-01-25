import { Component } from '@angular/core';
import { UserFormComponent } from '../../shared/components/user-form/user-form.component';
import { CardComponent } from '../../shared/components/card/card.component';

@Component({
  selector: 'app-profile',
  imports: [UserFormComponent, CardComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent {}
