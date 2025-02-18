import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgClass } from '@angular/common';
@Component({
  selector: 'app-form-button',
  standalone: true,
  imports: [NgClass],
  templateUrl: './form-button.component.html',
})
export class FormButtonComponent {
  @Input() public additionalStyles: string = '';
  @Output() public handleClick = new EventEmitter<void>();
  @Input() public disabled: boolean = false;
  protected onClick(): void {
    this.handleClick.emit();
  }
}
