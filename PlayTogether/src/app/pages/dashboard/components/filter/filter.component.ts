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

interface FilterForm {
  readonly filterTitle: FormControl<string | null>;
  readonly filterMicrophone: FormControl<boolean | null>;
  readonly filterGame: FormControl<string | null>;
}

export interface FilterValues {
  readonly filterTitle: string | null;
  readonly filterMicrophone: boolean | null;
  readonly filterGame: string | null;
}

@Component({
  selector: 'app-filter',
  imports: [ReactiveFormsModule, FormButtonComponent],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.scss',
})
export class FilterComponent implements OnInit, OnDestroy {
  protected games: Game[] = [];
  private sub!: Subscription;
  @Output() public filterChanged = new EventEmitter<FilterValues>();

  public constructor(private store: Store<AppState>) {}

  public ngOnInit(): void {
    this.sub = this.store.select(selectGames).subscribe((res) => {
      this.games = res;
    });
  }

  public ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  protected filterForm: FormGroup<FilterForm> = new FormGroup<FilterForm>({
    filterTitle: new FormControl('', {
      validators: [Validators.maxLength(50)],
    }),
    filterMicrophone: new FormControl(null),
    filterGame: new FormControl(null),
  });

  protected onFilter(): void {
    if (this.filterForm.valid) {
      const filterValues = this.filterForm.value;
      this.filterChanged.emit({
        filterTitle: filterValues.filterTitle!,
        filterMicrophone: filterValues.filterMicrophone!,
        filterGame: filterValues.filterGame!,
      });
    }
  }
}
