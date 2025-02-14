import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { postResolver } from './post.resolver';
import { TEST_PROVIDERS } from '../../../testing/test-providers';

describe('postResolver', () => {
  const executeResolver: ResolveFn<void> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => postResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...TEST_PROVIDERS],
    });
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
