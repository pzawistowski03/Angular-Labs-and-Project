import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { selectedPostResolver } from './selected-post.resolver';

describe('selectedPostResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => selectedPostResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
