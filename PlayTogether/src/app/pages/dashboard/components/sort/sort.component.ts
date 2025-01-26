import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormButtonComponent } from '../../../../shared/components/form-button/form-button.component';

interface SortForm {
  readonly sortCriteria: FormControl<'createdAt' | 'age' | 'title' | null>;
  readonly sortOrder: FormControl<'asc' | 'desc' | null>;
}

export interface SortValues {
  readonly sortCriteria: 'createdAt' | 'age' | 'title' | null;
  readonly sortOrder: 'asc' | 'desc' | null;
}

@Component({
  selector: 'app-sort',
  imports: [FormButtonComponent, ReactiveFormsModule],
  templateUrl: './sort.component.html',
  styleUrl: './sort.component.scss',
})
export class SortComponent {
  @Output() public sortChanged = new EventEmitter<SortValues>();

  protected sortForm: FormGroup<SortForm> = new FormGroup<SortForm>({
    sortCriteria: new FormControl<'createdAt' | 'age' | 'title' | null>(
      'createdAt'
    ),
    sortOrder: new FormControl<'asc' | 'desc' | null>('asc'),
  });

  protected onSort(): void {
    const sortValues = this.sortForm.value;
    this.sortChanged.emit({
      sortCriteria: sortValues.sortCriteria!,
      sortOrder: sortValues.sortOrder!,
    });
  }
}
