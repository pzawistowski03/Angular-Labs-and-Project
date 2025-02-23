import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  convertToParamMap,
  RouterStateSnapshot,
} from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { firstValueFrom, Observable } from 'rxjs';

import { postGuard } from './post.guard';
import * as PostActions from '../store/post/post.actions';
import { selectSelectedPost } from '../store/post/post.selector';
import { TEST_POST } from '../../testing/fixtures';

describe('postGuard', () => {
  let store: MockStore;

  const route = {
    paramMap: convertToParamMap({ postId: TEST_POST.id }),
  } as ActivatedRouteSnapshot;

  function activate(): Observable<boolean> {
    return TestBed.runInInjectionContext(() =>
      postGuard(route, {} as RouterStateSnapshot)
    ) as Observable<boolean>;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideMockStore({
          selectors: [{ selector: selectSelectedPost, value: null }],
        }),
      ],
    });
    store = TestBed.inject<MockStore<object>>(MockStore);
  });

  afterEach(() => store.resetSelectors());

  it('should open the page when the post is already selected', async () => {
    store.overrideSelector(selectSelectedPost, TEST_POST);
    const dispatch = spyOn(store, 'dispatch');

    expect(await firstValueFrom(activate())).toBeTrue();
    expect(dispatch).not.toHaveBeenCalled();
  });

  it('should load the post and wait for it', async () => {
    const dispatch = spyOn(store, 'dispatch');
    const result = firstValueFrom(activate());

    expect(dispatch).toHaveBeenCalledWith(
      PostActions.loadPost({ id: TEST_POST.id })
    );

    store.overrideSelector(selectSelectedPost, TEST_POST);
    store.refreshState();

    expect(await result).toBeTrue();
  });

  it('should reload when another post is selected', () => {
    store.overrideSelector(selectSelectedPost, { ...TEST_POST, id: 'other' });
    const dispatch = spyOn(store, 'dispatch');

    activate().subscribe();

    expect(dispatch).toHaveBeenCalledWith(
      PostActions.loadPost({ id: TEST_POST.id })
    );
  });
});
