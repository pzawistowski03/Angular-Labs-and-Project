import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

import { PaginationComponent } from './pagination.component';

describe('PaginationComponent', () => {
  let fixture: ComponentFixture<PaginationComponent>;
  let element: HTMLElement;

  function buttons(): HTMLButtonElement[] {
    return Array.from(element.querySelectorAll('button'));
  }

  function setInputs(page: number, totalPages: number): void {
    fixture.componentRef.setInput('page', page);
    fixture.componentRef.setInput('totalPages', totalPages);
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter([])],
      imports: [PaginationComponent, TranslateModule.forRoot()],
    }).compileComponents();

    fixture = TestBed.createComponent(PaginationComponent);
    element = fixture.nativeElement as HTMLElement;
  });

  it('should render nothing for a single page', () => {
    setInputs(0, 1);

    expect(element.querySelector('nav')).toBeNull();
  });

  it('should disable the previous button on the first page', () => {
    setInputs(0, 3);

    const [previous, next] = buttons();

    expect(previous.disabled).toBeTrue();
    expect(next.disabled).toBeFalse();
  });

  it('should disable the next button on the last page', () => {
    setInputs(2, 3);

    const [previous, next] = buttons();

    expect(previous.disabled).toBeFalse();
    expect(next.disabled).toBeTrue();
  });

  it('should emit the neighbouring page numbers', () => {
    const emitted: number[] = [];
    fixture.componentInstance.pageChange.subscribe((page) =>
      emitted.push(page)
    );
    setInputs(1, 3);

    const [previous, next] = buttons();
    next.click();
    previous.click();

    expect(emitted).toEqual([2, 0]);
  });
});
