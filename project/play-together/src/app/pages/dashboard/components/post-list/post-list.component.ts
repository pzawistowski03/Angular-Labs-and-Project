import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Post } from '../../../../features/dto/post.model';
import { AppState } from '../../../../store/auth';
import { selectPosts } from '../../../../store/post/post.selector';
import { DatePipe } from '@angular/common';
import { CardComponent } from '../../../../shared/components/card/card.component';
import {
  FilterComponent,
  SortAndFilterValues,
} from '../filter/filter.component';
import { PostService } from '../../../../services/post/post.service';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-post-list',
  imports: [
    CardComponent,
    FilterComponent,
    TranslatePipe,
    DatePipe,
    RouterLink,
  ],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.scss',
})
export class PostListComponent implements OnInit, OnDestroy {
  protected posts: Post[] = [];
  protected filteredAndSorted: Post[] = [];
  private sub!: Subscription;
  protected currentLang: string = '';
  public constructor(
    private store: Store<AppState>,
    private postService: PostService,
    private translate: TranslateService
  ) {}

  public ngOnInit(): void {
    this.sub = this.store.select(selectPosts).subscribe((res) => {
      this.posts = res.map((post) => ({
        ...post,
        createdAt: new Date(post.createdAt),
      }));
      this.filteredAndSorted = [...this.posts];
    });

    this.currentLang = this.translate.currentLang;
  }

  public ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  protected onSortAndFilterChanged(values: SortAndFilterValues): void {
    this.filteredAndSorted = this.postService.sortAndFilterPosts(
      this.posts,
      values
    );
  }
}
