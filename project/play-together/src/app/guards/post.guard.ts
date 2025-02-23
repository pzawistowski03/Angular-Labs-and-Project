import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { map, Observable } from 'rxjs';
import { AppState } from '../store/auth';
import { loadSelectedPost } from './load-selected-post';

export const postGuard: CanActivateFn = (
  route
): Observable<boolean | UrlTree> => {
  const router = inject(Router);
  const store = inject(Store<AppState>);

  return loadSelectedPost(store, route.paramMap.get('postId')).pipe(
    map((post) => post !== null || router.createUrlTree(['/posts']))
  );
};
