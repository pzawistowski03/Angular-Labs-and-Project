import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToggleLanguageButtonComponent } from './toggle-language-button.component';
import { TEST_PROVIDERS } from '../../../../testing/test-providers';

describe('ToggleLanguageButtonComponent', () => {
  let component: ToggleLanguageButtonComponent;
  let fixture: ComponentFixture<ToggleLanguageButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [...TEST_PROVIDERS],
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
