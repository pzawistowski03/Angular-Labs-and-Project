import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../../../store/auth';
import { Subscription } from 'rxjs';
import { Post } from '../../../features/dto/post.model';
import { selectSelectedPost } from '../../../store/post/post.selector';
import { DatePipe } from '@angular/common';
import { CardComponent } from '../../../shared/components/card/card.component';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { ionMic, ionMicOff } from '@ng-icons/ionicons';
import { UserCredentials } from '../../../features/dto/auth.model';
import { selectUser } from '../../../store/auth/auth.selector';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { ActivatedRoute } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-post',
  imports: [CardComponent, DatePipe, NgIcon, ButtonComponent, TranslatePipe],
  templateUrl: './post.component.html',
  styleUrl: './post.component.scss',
  viewProviders: [provideIcons({ ionMic, ionMicOff })],
})
export class PostComponent implements OnInit, OnDestroy {
  protected post!: Post | null;
  protected user!: UserCredentials | null;
  public postId!: string;
  private sub!: Subscription;
  protected currentLang: string = '';
  public constructor(
    private store: Store<AppState>,
    private route: ActivatedRoute,
    private translate: TranslateService
  ) {}

  public ngOnInit(): void {
    this.postId = this.route.snapshot.params['postId'] as string;
    this.currentLang = this.translate.currentLang;
    this.sub = this.store.select(selectSelectedPost).subscribe((res) => {
      this.post = res;
    });
    this.sub.add(
      this.store.select(selectUser).subscribe((res) => {
        this.user = res;
      })
    );
  }

  public ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
