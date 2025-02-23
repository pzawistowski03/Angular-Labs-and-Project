import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  convertToParamMap,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { firstValueFrom, Observable } from 'rxjs';

import { guestPostGuard } from './guest-post.guard';
import { selectSelectedPost } from '../store/post/post.selector';
import { selectUser } from '../store/auth/auth.selector';
import { TEST_POST, TEST_USER } from '../../testing/fixtures';

describe('guestPostGuard', () => {
  let store: MockStore;
  let router: jasmine.SpyObj<Router>;

  const route = {
    paramMap: convertToParamMap({ postId: TEST_POST.id }),
  } as ActivatedRouteSnapshot;

  function activate(): Observable<boolean> {
    return TestBed.runInInjectionContext(() =>
      guestPostGuard(route, {} as RouterStateSnapshot)
    ) as Observable<boolean>;
  }

  beforeEach(() => {
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    TestBed.configureTestingModule({
      providers: [
        provideMockStore({
          selectors: [
            { selector: selectSelectedPost, value: TEST_POST },
            { selector: selectUser, value: TEST_USER },
          ],
        }),
        { provide: Router, useValue: router },
      ],
    });
    store = TestBed.inject<MockStore<object>>(MockStore);
  });

  afterEach(() => store.resetSelectors());

  it('should let the owner edit the post', async () => {
    expect(await firstValueFrom(activate())).toBeTrue();
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('should send other users back to the posts', async () => {
    store.overrideSelector(selectUser, {
      ...TEST_USER,
      username: 'someoneelse',
    });

    expect(await firstValueFrom(activate())).toBeFalse();
    expect(router.navigate).toHaveBeenCalledWith(['/posts']);
  });
});
