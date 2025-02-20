import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmModalComponent } from './confirm-modal.component';
import { TranslateModule } from '@ngx-translate/core';
import { provideRouter } from '@angular/router';

describe('ConfirmModalComponent', () => {
  let component: ConfirmModalComponent;
  let fixture: ComponentFixture<ConfirmModalComponent>;
  let element: HTMLElement;

  function dialog(): HTMLDialogElement {
    return element.querySelector('dialog') as HTMLDialogElement;
  }

  function openModal(): void {
    element.querySelector<HTMLButtonElement>('app-button button')!.click();
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter([])],
      imports: [ConfirmModalComponent, TranslateModule.forRoot()],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfirmModalComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should keep the dialog closed until it is opened', () => {
    expect(dialog().open).toBeFalse();
  });

  it('should expose an accessible, labelled dialog when opened', () => {
    openModal();

    const title = element.querySelector('h3')!;

    expect(dialog().open).toBeTrue();
    expect(dialog().matches(':modal')).toBeTrue();
    expect(dialog().getAttribute('aria-labelledby')).toBe(title.id);
    expect(title.id).not.toBe('');
  });

  it('should close when the user declines', () => {
    openModal();

    element.querySelector<HTMLButtonElement>('dialog button.bg-white')!.click();

    expect(dialog().open).toBeFalse();
  });

  it('should close with the close button', () => {
    openModal();

    element.querySelector<HTMLButtonElement>('dialog button.absolute')!.click();

    expect(dialog().open).toBeFalse();
  });

  it('should emit when the action is confirmed', () => {
    const emitted = jasmine.createSpy('emitted');
    component.handleAction.subscribe(emitted);
    openModal();

    element
      .querySelector<HTMLButtonElement>('dialog button.bg-red-600')!
      .click();

    expect(emitted).toHaveBeenCalledTimes(1);
    expect(dialog().open).toBeFalse();
  });
});
