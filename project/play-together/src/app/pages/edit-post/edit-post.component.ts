import { Component, OnDestroy, OnInit } from '@angular/core';
import { CardComponent } from '../../shared/components/card/card.component';
import { PostFormComponent } from '../../shared/components/post-form/post-form.component';
import { TranslatePipe } from '@ngx-translate/core';
import { ConfirmModalComponent } from '../../shared/components/confirm-modal/confirm-modal.component';
import { Subscription } from 'rxjs';
import { Store } from '@ngrx/store';
import { AppState } from '../../store/auth';
import { selectSelectedPost } from '../../store/post/post.selector';
import { selectToken } from '../../store/auth/auth.selector';
import * as PostActions from '../../store/post/post.actions';

@Component({
  selector: 'app-edit-post',
  imports: [
    CardComponent,
    PostFormComponent,
    TranslatePipe,
    ConfirmModalComponent,
  ],
  templateUrl: './edit-post.component.html',
  styleUrl: './edit-post.component.scss',
})
export class EditPostComponent implements OnInit, OnDestroy {
  private postId: string = '';
  private token: string = '';
  private sub!: Subscription;
  protected isVisible: boolean = false;
  public constructor(private store: Store<AppState>) {}

  public ngOnInit(): void {
    this.sub = this.store.select(selectSelectedPost).subscribe((res) => {
      if (res) {
        this.postId = res.id;
      }
    });
    this.sub.add(
      this.store.select(selectToken).subscribe((res) => {
        if (res) {
          this.token = res;
        }
      })
    );
  }

  public ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  protected onClick(): void {
    this.isVisible = !this.isVisible;
  }

  protected deletePost(): void {
    if (this.postId && this.token) {
      this.store.dispatch(
        PostActions.deletePost({ id: this.postId, token: this.token })
      );
    }
    this.isVisible = !this.isVisible;
  }
}
