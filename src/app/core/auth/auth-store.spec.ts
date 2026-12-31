import { TestBed } from '@angular/core/testing';

import { AUTH_STORAGE_KEY, AuthStore } from './auth-store';

describe('AuthStore', () => {
  let store: AuthStore;

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [AuthStore],
    });
    store = TestBed.inject(AuthStore);
  });

  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('starts unauthenticated when storage is empty', () => {
    expect(store.isAuthenticated()).toBe(false);
    expect(store.currentUser()).toBeNull();
  });

  it('validates identifier and password on login', () => {
    const invalidId = store.login({
      identifier: 'not-valid',
      password: 'password123',
      rememberMe: true,
    });
    expect(invalidId.ok).toBe(false);

    const shortPassword = store.login({
      identifier: 'user@example.com',
      password: '123',
      rememberMe: true,
    });
    expect(shortPassword.ok).toBe(false);
    expect(store.isAuthenticated()).toBe(false);
  });

  it('persists session to localStorage when rememberMe is true and clears on logout', () => {
    const result = store.login({
      identifier: 'ali.rezaei@example.com',
      password: 'password123',
      rememberMe: true,
    });
    expect(result.ok).toBe(true);
    expect(store.isAuthenticated()).toBe(true);
    expect(localStorage.getItem(AUTH_STORAGE_KEY)).toBeTruthy();

    store.logout();
    expect(store.isAuthenticated()).toBe(false);
    expect(localStorage.getItem(AUTH_STORAGE_KEY)).toBeNull();
  });

  it('persists session to sessionStorage when rememberMe is false', () => {
    const result = store.login({
      identifier: '09123456789',
      password: 'password123',
      rememberMe: false,
    });
    expect(result.ok).toBe(true);
    expect(sessionStorage.getItem(AUTH_STORAGE_KEY)).toBeTruthy();
    expect(localStorage.getItem(AUTH_STORAGE_KEY)).toBeNull();
  });

  it('registers a user and syncs selected role to profile storage', () => {
    const result = store.register({
      displayName: 'سارا محمدی',
      identifier: '09121112233',
      role: 'analyst',
      password: 'password123',
    });
    expect(result.ok).toBe(true);
    expect(store.currentUser()?.displayName).toBe('سارا محمدی');
    expect(store.currentUser()?.role).toBe('analyst');
    expect(localStorage.getItem('finlares-profile-role')).toBe('analyst');
  });

  it('registers a user without an explicit role and keeps default profile role', () => {
    const result = store.register({
      displayName: 'رضا کریمی',
      identifier: '09123334455',
      password: 'password123',
    });
    expect(result.ok).toBe(true);
    expect(store.currentUser()?.displayName).toBe('رضا کریمی');
    expect(store.currentUser()?.role).toBe('user');
  });
});
