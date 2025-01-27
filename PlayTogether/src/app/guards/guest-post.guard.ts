import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '../store/auth';
import { inject } from '@angular/core';

export const guestPostGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const store = inject(Store<AppState>);
  const id = route.paramMap.get('postId');
  return store.select;
};
