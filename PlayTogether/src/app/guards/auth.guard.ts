import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectToken } from '../store/auth/auth.selector';
import { map, take } from 'rxjs';
import { AppState } from '../store/auth';

export const authGuard: CanActivateFn & CanActivateChildFn = () => {
  const router = inject(Router);
  const store = inject(Store<AppState>);

  return store.select(selectToken).pipe(
    take(1),
    map((token) => {
      if (token) {
        return true;
      }
      router.navigate(['/']);

      return false;
    })
  );
};
