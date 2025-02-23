import { Store } from '@ngrx/store';
import {
  combineLatest,
  filter,
  map,
  Observable,
  switchMap,
  take,
  tap,
} from 'rxjs';
import { Post } from '../features/dto/post.model';
import { AppState } from '../store/auth';
import * as PostActions from '../store/post/post.actions';
import {
  selectSelectedPost,
  selectSelectedPostStatus,
} from '../store/post/post.selector';

export function loadSelectedPost(
  store: Store<AppState>,
  id: string | null
): Observable<Post | null> {
  return store.select(selectSelectedPost).pipe(
    take(1),
    tap((post) => {
      if (id && post?.id !== id) {
        store.dispatch(PostActions.loadPost({ id }));
      }
    }),
    switchMap(() =>
      combineLatest([
        store.select(selectSelectedPost),
        store.select(selectSelectedPostStatus),
      ])
    ),
    filter(([post, status]) => post?.id === id || status === 'error'),
    take(1),
    map(([post]) => (post?.id === id ? post : null))
  );
}
