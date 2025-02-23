import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { firstValueFrom, Observable } from 'rxjs';

import { guestGuard } from './guest.guard';
import { selectToken } from '../store/auth/auth.selector';

describe('guestGuard', () => {
  let store: MockStore;
  let router: jasmine.SpyObj<Router>;

  function activate(): Observable<boolean> {
    return TestBed.runInInjectionContext(() =>
      guestGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot)
    ) as Observable<boolean>;
  }

  beforeEach(() => {
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    TestBed.configureTestingModule({
      providers: [
        provideMockStore({
          selectors: [{ selector: selectToken, value: null }],
        }),
        { provide: Router, useValue: router },
      ],
    });
    store = TestBed.inject<MockStore<object>>(MockStore);
  });

  afterEach(() => store.resetSelectors());

  it('should let visitors without a token see the page', async () => {
    expect(await firstValueFrom(activate())).toBeTrue();
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('should send signed-in users to the posts', async () => {
    store.overrideSelector(selectToken, 'jwt');

    expect(await firstValueFrom(activate())).toBeFalse();
    expect(router.navigate).toHaveBeenCalledWith(['/posts']);
  });
});
