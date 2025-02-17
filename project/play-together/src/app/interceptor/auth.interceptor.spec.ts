import { TestBed } from '@angular/core/testing';
import {
  HttpClient,
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { MockStore, provideMockStore } from '@ngrx/store/testing';

import { authInterceptor } from './auth.interceptor';
import * as AuthActions from '../store/auth/auth.actions';

describe('authInterceptor', () => {
  let http: HttpClient;
  let controller: HttpTestingController;
  let store: MockStore;

  function setup(token: string | null): void {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        provideMockStore({
          initialState: { auth: { token, user: null, error: null } },
        }),
      ],
    });
    http = TestBed.inject(HttpClient);
    controller = TestBed.inject(HttpTestingController);
    store = TestBed.inject<MockStore<object>>(MockStore);
  }

  afterEach(() => controller.verify());

  it('should add the bearer token to API requests', () => {
    setup('abc');

    http.get('/api/v1/posts').subscribe();

    const request = controller.expectOne('/api/v1/posts');
    expect(request.request.headers.get('Authorization')).toBe('Bearer abc');
    request.flush([]);
  });

  it('should not add the token to requests outside the API', () => {
    setup('abc');

    http.get('/assets/i18n/en.json').subscribe();

    const request = controller.expectOne('/assets/i18n/en.json');
    expect(request.request.headers.has('Authorization')).toBeFalse();
    request.flush({});
  });

  it('should not add a header when there is no token', () => {
    setup(null);

    http.get('/api/v1/posts').subscribe();

    const request = controller.expectOne('/api/v1/posts');
    expect(request.request.headers.has('Authorization')).toBeFalse();
    request.flush([]);
  });

  it('should dispatch sessionExpired when an authenticated request gets a 401', () => {
    setup('abc');
    const dispatch = spyOn(store, 'dispatch');

    http.get('/api/v1/posts').subscribe({ error: () => undefined });

    controller
      .expectOne('/api/v1/posts')
      .flush(null, { status: 401, statusText: 'Unauthorized' });

    expect(dispatch).toHaveBeenCalledWith(AuthActions.sessionExpired());
  });

  it('should not dispatch sessionExpired for other errors', () => {
    setup('abc');
    const dispatch = spyOn(store, 'dispatch');

    http.get('/api/v1/posts').subscribe({ error: () => undefined });

    controller
      .expectOne('/api/v1/posts')
      .flush(null, { status: 500, statusText: 'Server Error' });

    expect(dispatch).not.toHaveBeenCalled();
  });
});
