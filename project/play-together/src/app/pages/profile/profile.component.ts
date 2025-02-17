import { Component } from '@angular/core';
import { UserFormComponent } from '../../shared/components/user-form/user-form.component';
import { CardComponent } from '../../shared/components/card/card.component';
import { TranslatePipe } from '@ngx-translate/core';
import { ConfirmModalComponent } from '../../shared/components/confirm-modal/confirm-modal.component';
import { Store } from '@ngrx/store';
import { AppState } from '../../store/auth';
import * as AuthActions from '../../store/auth/auth.actions';

@Component({
  selector: 'app-profile',
  imports: [
    UserFormComponent,
    CardComponent,
    TranslatePipe,
    ConfirmModalComponent,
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
export class ProfileComponent {
  public constructor(private store: Store<AppState>) {}

  protected onDelete(): void {
    this.store.dispatch(AuthActions.deleteUser());
  }
}
