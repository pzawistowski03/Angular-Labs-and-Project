import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { gamesResolver } from './games.resolver';
import { TEST_PROVIDERS } from '../../../testing/test-providers';

describe('gamesResolver', () => {
  const executeResolver: ResolveFn<void> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => gamesResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...TEST_PROVIDERS],
    });
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
