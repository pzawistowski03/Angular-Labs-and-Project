import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonComponent } from '../button/button.component';
import { CardComponent } from '../card/card.component';

let nextModalId = 0;

@Component({
  selector: 'app-confirm-modal',
  imports: [TranslatePipe, ButtonComponent, CardComponent],
  templateUrl: './confirm-modal.component.html',
})
export class ConfirmModalComponent {
  @ViewChild('dialog', { static: true })
  private dialog!: ElementRef<HTMLDialogElement>;
  protected readonly titleId: string = `confirm-modal-title-${nextModalId++}`;
  @Output() public handleAction = new EventEmitter<void>();
  @Input() public buttonContent: string = 'ButtonContent';
  @Input() public modalContent: string = 'ModalContent';

  protected open(): void {
    this.dialog.nativeElement.showModal();
  }

  protected close(): void {
    this.dialog.nativeElement.close();
  }

  protected handle(): void {
    this.handleAction.emit();
    this.close();
  }
}
