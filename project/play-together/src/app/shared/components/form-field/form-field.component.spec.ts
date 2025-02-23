import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, Validators } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

import { FormFieldComponent } from './form-field.component';
import { LIMITS } from '../../validators/limits';
import { VALIDATION_MESSAGES } from '../../validators/validation-messages';

@Component({
  imports: [FormFieldComponent],
  template: `<app-form-field
    fieldId="title"
    label="posts.form.title"
    [control]="control"
    [messages]="messages"
  />`,
})
class HostComponent {
  public control = new FormControl<string | null>('', [
    Validators.required,
    Validators.minLength(LIMITS.title.min),
  ]);
  public messages = VALIDATION_MESSAGES.title;
}

describe('FormFieldComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let element: HTMLElement;
  let control: FormControl<string | null>;

  function input(): HTMLInputElement {
    return element.querySelector('input') as HTMLInputElement;
  }

  function touchAndEdit(value: string): void {
    input().value = value;
    input().dispatchEvent(new Event('input'));
    input().dispatchEvent(new Event('blur'));
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent, TranslateModule.forRoot()],
    }).compileComponents();

    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', {
      validation: {
        title: { length: 'Must have {{min}} - {{max}} characters.' },
      },
    });
    translate.use('en');

    fixture = TestBed.createComponent(HostComponent);
    element = fixture.nativeElement as HTMLElement;
    control = fixture.componentInstance.control;
    fixture.detectChanges();
  });

  it('should connect the label with the input', () => {
    const label = element.querySelector('label') as HTMLLabelElement;

    expect(input().id).toBe('title');
    expect(label.htmlFor).toBe('title');
    expect(label.textContent).toContain('posts.form.title');
  });

  it('should not show an error before the user touched the field', () => {
    expect(element.querySelector('[role="alert"]')).toBeNull();
    expect(input().getAttribute('aria-invalid')).toBe('false');
  });

  it('should show the message of the failing validator', () => {
    touchAndEdit('a');

    const error = element.querySelector('[role="alert"]') as HTMLElement;

    expect(error.id).toBe('title-error');
    expect(error.textContent).toContain('Must have 2 - 50 characters.');
    expect(input().getAttribute('aria-invalid')).toBe('true');
    expect(input().getAttribute('aria-describedby')).toBe('title-error');
  });

  it('should hide the error once the value is valid', () => {
    touchAndEdit('a');
    touchAndEdit('example');

    expect(element.querySelector('[role="alert"]')).toBeNull();
    expect(control.valid).toBeTrue();
  });
});
