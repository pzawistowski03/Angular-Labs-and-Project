import { Component, OnDestroy, OnInit } from '@angular/core';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../store/auth';
import { Subscription } from 'rxjs';
import { selectSelectedPost } from '../../../../store/post/post.selector';
import * as PostActions from '../../../../store/post/post.actions';
import { selectToken } from '../../../../store/auth/auth.selector';
@Component({
  selector: 'app-delete-post-modal',
  imports: [ButtonComponent, CardComponent],
  templateUrl: './delete-post-modal.component.html',
  styleUrl: './delete-post-modal.component.scss',
})
export class DeletePostModalComponent implements OnInit, OnDestroy {
  private postId: string = '';
  private token: string = '';
  private sub!: Subscription;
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
  protected isVisible: boolean = false;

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
