import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { postGuard } from './post.guard';
import { TEST_PROVIDERS } from '../../testing/test-providers';

describe('postGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => postGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...TEST_PROVIDERS],
    });
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
