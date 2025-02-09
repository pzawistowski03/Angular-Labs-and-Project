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
import { selectGames } from '../../../../store/games/game.selector';
import { TranslatePipe } from '@ngx-translate/core';

interface SortAndFilterForm {
  readonly sortCriteria: FormControl<'createdAt' | 'age' | 'title' | null>;
  readonly sortOrder: FormControl<'asc' | 'desc' | null>;
  readonly filterTitle: FormControl<string | null>;
  readonly filterMicrophone: FormControl<boolean | null>;
  readonly filterGame: FormControl<string | null>;
}

export interface SortAndFilterValues {
  readonly sortCriteria: 'createdAt' | 'age' | 'title' | null;
  readonly sortOrder: 'asc' | 'desc' | null;
  readonly filterTitle: string | null;
  readonly filterMicrophone: boolean | null;
  readonly filterGame: string | null;
}

@Component({
  selector: 'app-filter',
  imports: [ReactiveFormsModule, FormButtonComponent, TranslatePipe],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.scss',
})
export class FilterComponent implements OnInit, OnDestroy {
  protected games: Game[] = [];
  private sub!: Subscription;
  @Output() public filterChanged = new EventEmitter<SortAndFilterValues>();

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
      filterMicrophone: new FormControl(null),
      filterGame: new FormControl(null),
      sortCriteria: new FormControl<'createdAt' | 'age' | 'title' | null>(
        'createdAt'
      ),
      sortOrder: new FormControl<'asc' | 'desc' | null>(null),
    });

  protected onSortAndFilter(): void {
    if (this.sortAndFilterForm.valid) {
      const sortAndFilterValues = this.sortAndFilterForm.value;
      this.filterChanged.emit({
        filterTitle: sortAndFilterValues.filterTitle!,
        filterMicrophone: sortAndFilterValues.filterMicrophone!,
        filterGame: sortAndFilterValues.filterGame!,
        sortCriteria: sortAndFilterValues.sortCriteria!,
        sortOrder: sortAndFilterValues.sortOrder!,
      });
    }
  }
}
