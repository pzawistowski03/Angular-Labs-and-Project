import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToggleThemeButtonComponent } from './toggle-theme-button.component';
import { TranslateModule } from '@ngx-translate/core';

describe('ToggleThemeButtonComponent', () => {
  let component: ToggleThemeButtonComponent;
  let fixture: ComponentFixture<ToggleThemeButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToggleThemeButtonComponent, TranslateModule.forRoot()],
    }).compileComponents();

    fixture = TestBed.createComponent(ToggleThemeButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should label the checkbox for assistive technology', () => {
    const input = (fixture.nativeElement as HTMLElement).querySelector(
      'input[type="checkbox"]'
    )!;

    expect(input.getAttribute('aria-label')).toBe('nav.toggleTheme');
  });
});
