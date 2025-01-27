import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { ownerPostGuard } from './owner-post.guard';

describe('ownerPostGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => ownerPostGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
