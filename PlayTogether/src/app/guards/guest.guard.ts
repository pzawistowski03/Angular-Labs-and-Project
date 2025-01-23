import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectToken } from '../store/auth/auth.selector';
import { map, take } from 'rxjs';

export const guestGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const store = inject(Store);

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
