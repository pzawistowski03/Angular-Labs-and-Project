import { CanActivateFn } from '@angular/router';

export const ownerPostGuard: CanActivateFn = (route, state) => {
  return true;
};
