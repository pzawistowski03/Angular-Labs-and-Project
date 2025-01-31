import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonComponent } from '../button/button.component';
import { CardComponent } from '../card/card.component';

@Component({
  selector: 'app-confirm-modal',
  imports: [TranslatePipe, ButtonComponent, CardComponent],
  templateUrl: './confirm-modal.component.html',
  styleUrl: './confirm-modal.component.scss',
})
export class ConfirmModalComponent {
  protected isVisible: boolean = false;
  @Output() public handleAction = new EventEmitter<void>();
  @Input() public buttonContent: string = 'ButtonContent';
  @Input() public modalContent: string = 'ModalContent';
  protected onClick(): void {
    this.isVisible = !this.isVisible;
  }

  protected handle(): void {
    this.handleAction.emit();
  }
}
