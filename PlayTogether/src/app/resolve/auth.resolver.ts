import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import * as AuthActions from '../store/auth/auth.actions';
import { AppState } from '../store/auth';
import { selectUser, selectUserLoading } from '../store/auth/auth.selector';
import { catchError, map, switchMap, take, throwError } from 'rxjs';
export const authResolver: ResolveFn<any> = () => {
  // zaktualizuj auth.resolver, że jak token jest nieważny, ogólnie jak jest nicht gut to żeby usuwało token i wywalało do strony głównej
  const store = inject(Store<AppState>);
  const router = inject(Router);
  /* 
  dałem coś takiego, bo nie wiedziałem, jak to rozwiązać, bo mam ten cały stan ngrx
  więc po co tutaj teraz pobierać i w jakimś komponencie bawić się w subskrybcje i odsubskrybowanie
  skoro mam wszystko wlasnie w ngrx, ale chciałem, żeby było ładowane przed załadowaniem komponentu,
  chociaż obawiam sie, że jest to asynchroniczne więc to sie pewnie wykonuje i przepuszcza nieważne co
  tuaj moze taki effect napisac?? Nie mam pojecia sacz
  */

  /* 
  Nie wiem czy wtedy korzystać z tego co pobrałem, w sensie Usera, czy na nowo w komponencie sobie pobierać usera, 
  bo to i tak idzie z selectora
  */

  return store.select(selectUserLoading).pipe(
    take(1),
    map((loading) => {
      if (!loading) {
        store.dispatch(AuthActions.getUser());
      }

      return true;
    }),
    switchMap(() =>
      store.select(selectUser).pipe(
        take(1),
        catchError(() => {
          router.navigate(['/login']);

          return throwError(() => new Error('User not found'));
        })
      )
    )
  );
};
