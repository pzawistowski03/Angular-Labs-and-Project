import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonComponent } from './button.component';
import { provideRouter } from '@angular/router';

describe('ButtonComponent', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter([])],
      imports: [ButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render a button that does not submit forms by default', () => {
    expect(element.querySelector('button')!.getAttribute('type')).toBe(
      'button'
    );
    expect(element.querySelector('a')).toBeNull();
  });

  it('should render a link when a route is provided', () => {
    fixture.componentRef.setInput('routerLink', '/login');
    fixture.detectChanges();

    expect(element.querySelector('button')).toBeNull();
    expect(element.querySelector('a')!.getAttribute('href')).toBe('/login');
  });

  it('should honour the disabled input', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    expect(element.querySelector('button')!.disabled).toBeTrue();
  });
});
