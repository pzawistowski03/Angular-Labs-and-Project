import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import {
  DEFAULT_POST_QUERY,
  Post,
  PostFilterValues,
  PostQuery,
} from '../../../../features/dto/post.model';
import { PageInfo } from '../../../../features/dto/page.model';
import { AppState } from '../../../../store/auth';
import * as PostActions from '../../../../store/post/post.actions';
import {
  selectPostListStatus,
  selectPostPage,
  selectPostQuery,
  selectPosts,
} from '../../../../store/post/post.selector';
import { LoadStatus } from '../../../../store/post/post.state';
import { DatePipe } from '@angular/common';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { FilterComponent } from '../filter/filter.component';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-post-list',
  imports: [
    CardComponent,
    FilterComponent,
    PaginationComponent,
    TranslatePipe,
    DatePipe,
    RouterLink,
  ],
  templateUrl: './post-list.component.html',
})
export class PostListComponent implements OnInit, OnDestroy {
  protected posts: Post[] = [];
  protected pageInfo: PageInfo | null = null;
  protected status: LoadStatus = 'idle';
  private query: PostQuery = DEFAULT_POST_QUERY;
  private sub!: Subscription;
  protected currentLang: string = '';
  public constructor(
    private store: Store<AppState>,
    private translate: TranslateService
  ) {}

  public ngOnInit(): void {
    this.sub = this.store.select(selectPosts).subscribe((res) => {
      this.posts = res.map((post) => ({
        ...post,
        createdAt: new Date(post.createdAt),
      }));
    });
    this.sub.add(
      this.store.select(selectPostPage).subscribe((res) => {
        this.pageInfo = res;
      })
    );
    this.sub.add(
      this.store.select(selectPostListStatus).subscribe((res) => {
        this.status = res;
      })
    );
    this.sub.add(
      this.store.select(selectPostQuery).subscribe((res) => {
        this.query = res;
      })
    );

    this.currentLang = this.translate.currentLang;
  }

  public ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  protected onFilterChanged(values: PostFilterValues): void {
    this.store.dispatch(
      PostActions.loadPosts({
        query: { ...values, page: 0, size: this.query.size },
      })
    );
  }

  protected onPageChange(page: number): void {
    this.store.dispatch(
      PostActions.loadPosts({ query: { ...this.query, page } })
    );
  }
}
