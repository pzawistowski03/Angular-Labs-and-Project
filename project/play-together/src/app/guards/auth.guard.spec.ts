import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { firstValueFrom, Observable } from 'rxjs';

import { authGuard } from './auth.guard';
import * as AuthActions from '../store/auth/auth.actions';
import { selectUser } from '../store/auth/auth.selector';
import { TEST_USER } from '../../testing/fixtures';

describe('authGuard', () => {
  let store: MockStore;

  function activate(): Observable<boolean> {
    return TestBed.runInInjectionContext(() =>
      authGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot)
    ) as Observable<boolean>;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideMockStore({
          selectors: [{ selector: selectUser, value: null }],
        }),
      ],
    });
    store = TestBed.inject<MockStore<object>>(MockStore);
  });

  afterEach(() => store.resetSelectors());

  it('should let a signed-in user through without reloading the user', async () => {
    store.overrideSelector(selectUser, TEST_USER);
    const dispatch = spyOn(store, 'dispatch');

    expect(await firstValueFrom(activate())).toBeTrue();
    expect(dispatch).not.toHaveBeenCalled();
  });

  it('should request the user and wait until it is available', async () => {
    const dispatch = spyOn(store, 'dispatch');
    const result = firstValueFrom(activate());

    expect(dispatch).toHaveBeenCalledWith(AuthActions.getUser());

    store.overrideSelector(selectUser, TEST_USER);
    store.refreshState();

    expect(await result).toBeTrue();
  });
});
