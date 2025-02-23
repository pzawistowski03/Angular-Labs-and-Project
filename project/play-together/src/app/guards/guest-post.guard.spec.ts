import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  convertToParamMap,
  provideRouter,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { firstValueFrom, Observable } from 'rxjs';

import { guestPostGuard } from './guest-post.guard';
import {
  selectSelectedPost,
  selectSelectedPostStatus,
} from '../store/post/post.selector';
import { selectUser } from '../store/auth/auth.selector';
import { TEST_POST, TEST_USER } from '../../testing/fixtures';

describe('guestPostGuard', () => {
  let store: MockStore;

  const route = {
    paramMap: convertToParamMap({ postId: TEST_POST.id }),
  } as ActivatedRouteSnapshot;

  function activate(): Observable<boolean | UrlTree> {
    return TestBed.runInInjectionContext(() =>
      guestPostGuard(route, {} as RouterStateSnapshot)
    ) as Observable<boolean | UrlTree>;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideMockStore({
          selectors: [
            { selector: selectSelectedPost, value: TEST_POST },
            { selector: selectSelectedPostStatus, value: 'loaded' },
            { selector: selectUser, value: TEST_USER },
          ],
        }),
        provideRouter([]),
      ],
    });
    store = TestBed.inject<MockStore<object>>(MockStore);
  });

  afterEach(() => store.resetSelectors());

  it('should let the owner edit the post', async () => {
    expect(await firstValueFrom(activate())).toBeTrue();
  });

  it('should redirect other users to the posts', async () => {
    store.overrideSelector(selectUser, {
      ...TEST_USER,
      username: 'someoneelse',
    });

    const result = await firstValueFrom(activate());

    expect(result instanceof UrlTree).toBeTrue();
    expect(result.toString()).toBe('/posts');
  });

  it('should redirect to the posts when the post cannot be loaded', async () => {
    spyOn(store, 'dispatch');
    store.overrideSelector(selectSelectedPost, null);
    store.overrideSelector(selectSelectedPostStatus, 'error');

    const result = await firstValueFrom(activate());

    expect(result.toString()).toBe('/posts');
  });
});
