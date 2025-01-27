import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { guestPostGuard } from './guest-post.guard';

describe('guestPostGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => guestPostGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
