import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToggleLanguageButtonComponent } from './toggle-language-button.component';

describe('ToggleLanguageButtonComponent', () => {
  let component: ToggleLanguageButtonComponent;
  let fixture: ComponentFixture<ToggleLanguageButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToggleLanguageButtonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToggleLanguageButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
