import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { firstValueFrom, Observable } from 'rxjs';

import { guestGuard } from './guest.guard';
import { selectToken } from '../store/auth/auth.selector';

describe('guestGuard', () => {
  let store: MockStore;

  function activate(): Observable<boolean | UrlTree> {
    return TestBed.runInInjectionContext(() =>
      guestGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot)
    ) as Observable<boolean | UrlTree>;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideMockStore({
          selectors: [{ selector: selectToken, value: null }],
        }),
        provideRouter([]),
      ],
    });
    store = TestBed.inject<MockStore<object>>(MockStore);
  });

  afterEach(() => store.resetSelectors());

  it('should let visitors without a token see the page', async () => {
    expect(await firstValueFrom(activate())).toBeTrue();
  });

  it('should redirect signed-in users to the posts', async () => {
    store.overrideSelector(selectToken, 'jwt');

    const result = await firstValueFrom(activate());

    expect(result instanceof UrlTree).toBeTrue();
    expect(result.toString()).toBe('/posts');
  });
});
