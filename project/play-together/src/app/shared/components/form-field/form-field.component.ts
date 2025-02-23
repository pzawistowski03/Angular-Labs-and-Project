import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import {
  firstValidationMessage,
  ValidationMessage,
  ValidationMessages,
} from '../../validators/validation-messages';

@Component({
  selector: 'app-form-field',
  imports: [NgClass, ReactiveFormsModule, TranslatePipe],
  templateUrl: './form-field.component.html',
  host: { class: 'block' },
})
export class FormFieldComponent {
  @Input({ required: true }) public control!: FormControl<string | null>;
  @Input({ required: true }) public fieldId!: string;
  @Input({ required: true }) public label!: string;
  @Input() public type: 'text' | 'email' | 'password' = 'text';
  @Input() public messages: ValidationMessages = {};
  @Input() public large = false;

  protected get invalid(): boolean {
    return this.control.touched && this.control.invalid && this.control.dirty;
  }

  protected get message(): ValidationMessage | null {
    return firstValidationMessage(this.control, this.messages);
  }
}
