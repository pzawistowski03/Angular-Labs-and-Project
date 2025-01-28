import { Component, OnDestroy, OnInit } from '@angular/core';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../store/auth';
import * as AuthActions from '../../../../store/auth/auth.actions';
import { selectToken } from '../../../../store/auth/auth.selector';
import { Subscription } from 'rxjs';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-delete-user',
  imports: [CardComponent, ButtonComponent, TranslatePipe],
  templateUrl: './delete-user.component.html',
  styleUrl: './delete-user.component.scss',
})
export class DeleteUserComponent implements OnInit, OnDestroy {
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

  protected onClick(): void {
    if (this.token) {
      this.store.dispatch(AuthActions.deleteUser({ token: this.token }));
    }
  }
}
