import {
  EnvironmentProviders,
  Provider,
  importProvidersFrom,
} from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { provideMockStore } from '@ngrx/store/testing';
import { TranslateModule } from '@ngx-translate/core';

/**
 * Providers shared by the unit tests: router, HTTP (mocked backend),
 * a mock NgRx store and ngx-translate with no translations loaded.
 */
export const TEST_PROVIDERS: (Provider | EnvironmentProviders)[] = [
  provideRouter([]),
  provideHttpClient(),
  provideHttpClientTesting(),
  provideMockStore({}),
  importProvidersFrom(TranslateModule.forRoot()),
];
