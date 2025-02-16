import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToggleLanguageButtonComponent } from './toggle-language-button.component';
import { TranslateModule } from '@ngx-translate/core';

describe('ToggleLanguageButtonComponent', () => {
  let component: ToggleLanguageButtonComponent;
  let fixture: ComponentFixture<ToggleLanguageButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToggleLanguageButtonComponent, TranslateModule.forRoot()],
    }).compileComponents();

    fixture = TestBed.createComponent(ToggleLanguageButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
