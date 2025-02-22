import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-pagination',
  imports: [ButtonComponent, TranslatePipe],
  templateUrl: './pagination.component.html',
})
export class PaginationComponent {
  @Input() public page: number = 0;
  @Input() public totalPages: number = 0;
  @Output() public pageChange = new EventEmitter<number>();

  protected get hasPrevious(): boolean {
    return this.page > 0;
  }

  protected get hasNext(): boolean {
    return this.page + 1 < this.totalPages;
  }

  protected go(page: number): void {
    this.pageChange.emit(page);
  }
}
