import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, Subscription } from 'rxjs';
import { Post } from '../../../../features/dto/post.model';
import { AppState } from '../../../../store/auth';
import { selectPosts } from '../../../../store/post/post.selector';
import { DatePipe } from '@angular/common';
import { CardComponent } from '../../../../shared/components/card/card.component';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

interface FilterSortForm {
  readonly sortCriteria: FormControl<'createdAt' | 'age' | 'title' | null>;
  readonly sortOrder: FormControl<'asc' | 'desc' | null>;
  readonly filterTitle: FormControl<string | null>;
  readonly filterMicrophone: FormControl<boolean | null>;
  readonly filterGames: FormControl<string | null>;
}

@Component({
  selector: 'app-post-list',
  imports: [CardComponent, DatePipe, ReactiveFormsModule],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.scss',
})
export class PostListComponent implements OnInit, OnDestroy {
  protected posts: Post[] = [];

  protected filteredAndSorted: Post[] = [];
  protected posts$!: Observable<Post[]>;
  private sub!: Subscription;

  public constructor(private store: Store<AppState>) {}

  public ngOnInit(): void {
    this.posts$ = this.store.select(selectPosts);
    this.sub = this.store.select(selectPosts).subscribe((res) => {
      this.posts = res;
      this.filteredAndSorted = [...res];
    });
  }

  public ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  protected filterSortForm: FormGroup<FilterSortForm> =
    new FormGroup<FilterSortForm>({
      sortCriteria: new FormControl('title'),
      sortOrder: new FormControl('asc'),
      filterTitle: new FormControl('', {
        validators: [Validators.maxLength(50)],
      }),
      filterMicrophone: new FormControl(null),
      filterGames: new FormControl(null),
    });
}
