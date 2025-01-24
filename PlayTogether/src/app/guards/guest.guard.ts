import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectToken } from '../store/auth/auth.selector';
import { map, take } from 'rxjs';
import { AppState } from '../store/auth';

export const guestGuard: CanActivateFn = () => {
  const router = inject(Router);
  const store = inject(Store<AppState>);

  return store.select(selectToken).pipe(
    take(1),
    map((token) => {
      if (token) {
        router.navigate(['/dashboard']);

        return false;
      }

      return true;
    })
  );
};
