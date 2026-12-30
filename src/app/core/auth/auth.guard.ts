import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthStore } from './auth-store';

/**
 * Protects `/profile` and all its child routes. Unauthenticated visitors are
 * redirected to `/auth` with `returnUrl` preserved so login/registration returns
 * them straight to their intended destination.
 */
export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthStore);
  const router = inject(Router);

  if (auth.isAuthenticated()) {
    return true;
  }

  return router.createUrlTree(['/auth'], {
    queryParams: { returnUrl: state.url },
  });
};

/**
 * Keeps authenticated users out of `/auth` by sending them straight to `/profile`.
 */
export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthStore);
  const router = inject(Router);

  return auth.isAuthenticated() ? router.createUrlTree(['/profile']) : true;
};
