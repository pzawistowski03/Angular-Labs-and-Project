import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { Post } from '../../../../features/dto/post.model';
import { AppState } from '../../../../store/auth';
import { selectPosts } from '../../../../store/post/post.selector';
import { DatePipe } from '@angular/common';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { SortComponent, SortValues } from '../sort/sort.component';
import { FilterComponent, FilterValues } from '../filter/filter.component';
import { PostService } from '../../../../services/post/post.service';

@Component({
  selector: 'app-post-list',
  imports: [CardComponent, DatePipe, SortComponent, FilterComponent],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.scss',
})
export class PostListComponent implements OnInit, OnDestroy {
  protected posts: Post[] = [];
  protected filteredAndSorted: Post[] = [];
  private sub!: Subscription;
  public constructor(
    private store: Store<AppState>,
    private postService: PostService
  ) {}

  public ngOnInit(): void {
    this.sub = this.store.select(selectPosts).subscribe((res) => {
      this.posts = res.map((post) => ({
        ...post,
        createdAt: new Date(post.createdAt),
      }));
      this.filteredAndSorted = [...this.posts];
    });
  }

  public ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  protected onSortChanged(sortValues: SortValues): void {
    this.applySort(sortValues);
  }

  protected onFilterChanged(filterValues: FilterValues): void {
    console.log(filterValues);
  }

  private applySort(sortValues: SortValues): void {
    const initalSortValues: SortValues = {
      sortCriteria: 'createdAt',
      sortOrder: 'asc',
    };

    const initialFilterValues: FilterValues = {
      filterTitle: null,
      filterGame: null,
      filterMicrophone: null,
    };
    console.log(sortValues);
    const sortedPosts = [...this.posts];

    if (sortValues.sortCriteria === 'createdAt') {
      sortedPosts.sort((a, b) =>
        sortValues.sortOrder === 'asc'
          ? a.createdAt.getTime() - b.createdAt.getTime()
          : b.createdAt.getTime() - a.createdAt.getTime()
      );
      this.filteredAndSorted = sortedPosts;

      return;
    }

    if (sortValues.sortCriteria === 'age') {
      sortedPosts.sort((a, b) =>
        sortValues.sortOrder === 'asc'
          ? a.minimumAge - b.minimumAge
          : b.minimumAge - a.minimumAge
      );

      this.filteredAndSorted = sortedPosts;

      return;
    }

    sortedPosts.sort((a, b) =>
      sortValues.sortOrder === 'asc'
        ? a.title.localeCompare(b.title)
        : b.title.localeCompare(a.title)
    );

    this.filteredAndSorted = sortedPosts;
  }
}
