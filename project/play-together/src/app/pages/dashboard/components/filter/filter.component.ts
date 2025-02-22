import {
  Component,
  Output,
  EventEmitter,
  OnDestroy,
  OnInit,
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FormButtonComponent } from '../../../../shared/components/form-button/form-button.component';
import { Subscription } from 'rxjs';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../store/auth';
import { Game } from '../../../../features/dto/game.model';
import {
  PostFilterValues,
  PostSortProperty,
} from '../../../../features/dto/post.model';
import { selectGames } from '../../../../store/games/game.selector';
import { TranslatePipe } from '@ngx-translate/core';

type SortCriteria = 'createdAt' | 'age' | 'title';

const SORT_PROPERTIES: Readonly<Record<SortCriteria, PostSortProperty>> = {
  createdAt: 'createdAt',
  age: 'minimumAge',
  title: 'title',
};

interface SortAndFilterForm {
  readonly sortCriteria: FormControl<SortCriteria | null>;
  readonly sortOrder: FormControl<'asc' | 'desc' | null>;
  readonly filterTitle: FormControl<string | null>;
  readonly filterMicrophone: FormControl<boolean | null>;
  readonly filterGame: FormControl<string | null>;
}

@Component({
  selector: 'app-filter',
  imports: [ReactiveFormsModule, FormButtonComponent, TranslatePipe],
  templateUrl: './filter.component.html',
})
export class FilterComponent implements OnInit, OnDestroy {
  protected games: Game[] = [];
  private sub!: Subscription;
  @Output() public filterChanged = new EventEmitter<PostFilterValues>();

  public constructor(private store: Store<AppState>) {}

  public ngOnInit(): void {
    this.sub = this.store.select(selectGames).subscribe((res) => {
      this.games = res;
    });
  }

  public ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  protected sortAndFilterForm: FormGroup<SortAndFilterForm> =
    new FormGroup<SortAndFilterForm>({
      filterTitle: new FormControl('', {
        validators: [Validators.maxLength(50)],
      }),
      filterMicrophone: new FormControl<boolean | null>(null),
      filterGame: new FormControl<string | null>(null),
      sortCriteria: new FormControl<SortCriteria | null>('createdAt'),
      sortOrder: new FormControl<'asc' | 'desc' | null>('desc'),
    });

  protected onSortAndFilter(): void {
    if (this.sortAndFilterForm.valid) {
      const values = this.sortAndFilterForm.value;
      this.filterChanged.emit({
        title: values.filterTitle?.trim() || null,
        game: values.filterGame ?? null,
        microphone: values.filterMicrophone ?? null,
        sort: SORT_PROPERTIES[values.sortCriteria ?? 'createdAt'],
        direction: values.sortOrder ?? 'desc',
      });
    }
  }
}
