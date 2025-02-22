import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilterComponent } from './filter.component';
import { provideMockStore } from '@ngrx/store/testing';
import { TranslateModule } from '@ngx-translate/core';
import { PostFilterValues } from '../../../../features/dto/post.model';

describe('FilterComponent', () => {
  let component: FilterComponent;
  let fixture: ComponentFixture<FilterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideMockStore({})],
      imports: [FilterComponent, TranslateModule.forRoot()],
    }).compileComponents();

    fixture = TestBed.createComponent(FilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  function submit(): PostFilterValues[] {
    const emitted: PostFilterValues[] = [];
    component.filterChanged.subscribe((values) => emitted.push(values));
    (fixture.nativeElement as HTMLElement)
      .querySelector('form')!
      .dispatchEvent(new Event('submit'));

    return emitted;
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit the default sorting when nothing was changed', () => {
    expect(submit()).toEqual([
      {
        title: null,
        game: null,
        microphone: null,
        sort: 'createdAt',
        direction: 'desc',
      },
    ]);
  });

  it('should translate the chosen options to API values', () => {
    const form = (
      component as unknown as {
        sortAndFilterForm: { patchValue(value: object): void };
      }
    ).sortAndFilterForm;
    form.patchValue({
      filterTitle: '  example ',
      filterGame: 'example game',
      filterMicrophone: true,
      sortCriteria: 'age',
      sortOrder: 'asc',
    });

    expect(submit()).toEqual([
      {
        title: 'example',
        game: 'example game',
        microphone: true,
        sort: 'minimumAge',
        direction: 'asc',
      },
    ]);
  });
});
