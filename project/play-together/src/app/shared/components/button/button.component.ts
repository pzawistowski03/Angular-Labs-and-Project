import { NgClass, NgTemplateOutlet } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-button',
  imports: [NgClass, NgTemplateOutlet, RouterLink],
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  @Input() public additionalStyles: string = '';
  @Input() public routerLink?: string;
  @Input() public disabled: boolean = false;
  @Input() public type: 'button' | 'submit' | 'reset' = 'button';
}
