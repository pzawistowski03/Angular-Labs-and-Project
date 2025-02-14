import { InjectionToken } from '@angular/core';

/**
 * Base URL of the REST API. It is relative on purpose: the dev server proxies
 * `/api` to the backend (see proxy.conf.js) and in production a reverse proxy
 * is expected to do the same, so no backend host is baked into the bundle.
 * Provide a different value in `app.config.ts` to point at another host.
 */
export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL', {
  providedIn: 'root',
  factory: (): string => '/api/v1',
});
