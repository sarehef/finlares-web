import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot,
  UrlTree,
  provideRouter,
} from '@angular/router';

import { authGuard, guestGuard } from './auth.guard';
import { AuthStore } from './auth-store';

describe('auth guards', () => {
  let store: AuthStore;
  let router: Router;

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), AuthStore],
    });
    store = TestBed.inject(AuthStore);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('authGuard redirects unauthenticated users to /auth with returnUrl', () => {
    const result = TestBed.runInInjectionContext(() =>
      authGuard({} as ActivatedRouteSnapshot, { url: '/profile/settings' } as RouterStateSnapshot),
    );
    expect(result instanceof UrlTree).toBe(true);
    expect(router.serializeUrl(result as UrlTree)).toBe('/auth?returnUrl=%2Fprofile%2Fsettings');
  });

  it('authGuard allows authenticated users through', () => {
    store.login({ identifier: 'user@example.com', password: 'password123', rememberMe: true });
    const result = TestBed.runInInjectionContext(() =>
      authGuard({} as ActivatedRouteSnapshot, { url: '/profile' } as RouterStateSnapshot),
    );
    expect(result).toBe(true);
  });

  it('guestGuard allows unauthenticated users and redirects authenticated users to /profile', () => {
    const guestResult = TestBed.runInInjectionContext(() =>
      guestGuard({} as ActivatedRouteSnapshot, { url: '/auth' } as RouterStateSnapshot),
    );
    expect(guestResult).toBe(true);

    store.login({ identifier: 'user@example.com', password: 'password123', rememberMe: true });
    const authedResult = TestBed.runInInjectionContext(() =>
      guestGuard({} as ActivatedRouteSnapshot, { url: '/auth' } as RouterStateSnapshot),
    );
    expect(authedResult instanceof UrlTree).toBe(true);
    expect(router.serializeUrl(authedResult as UrlTree)).toBe('/profile');
  });
});
