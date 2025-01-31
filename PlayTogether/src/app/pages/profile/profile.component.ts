import { Component, OnDestroy, OnInit } from '@angular/core';
import { UserFormComponent } from '../../shared/components/user-form/user-form.component';
import { CardComponent } from '../../shared/components/card/card.component';
import { TranslatePipe } from '@ngx-translate/core';
import { ConfirmModalComponent } from '../../shared/components/confirm-modal/confirm-modal.component';
import { Subscription } from 'rxjs';
import { Store } from '@ngrx/store';
import { AppState } from '../../store/auth';
import { selectToken } from '../../store/auth/auth.selector';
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
export class ProfileComponent implements OnInit, OnDestroy {
  private tokenSubscription!: Subscription;
  private token!: string | null;
  public constructor(private store: Store<AppState>) {}
  public ngOnDestroy(): void {
    this.tokenSubscription.unsubscribe();
  }

  public ngOnInit(): void {
    this.tokenSubscription = this.store.select(selectToken).subscribe((res) => {
      this.token = res;
    });
  }

  protected onDelete(): void {
    if (this.token) {
      this.store.dispatch(AuthActions.deleteUser({ token: this.token }));
    }
  }
}
