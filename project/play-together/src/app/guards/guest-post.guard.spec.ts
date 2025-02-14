import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { guestPostGuard } from './guest-post.guard';
import { TEST_PROVIDERS } from '../../testing/test-providers';

describe('guestPostGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => guestPostGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...TEST_PROVIDERS],
    });
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
