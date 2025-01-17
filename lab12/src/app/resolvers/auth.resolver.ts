import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../servies/auth.service';
export const authResolver: ResolveFn<void> = (route, state) => {
  const authService = inject(AuthService)


  return authService.sendReq()
};
