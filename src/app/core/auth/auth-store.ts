import { DOCUMENT, Service, computed, inject, signal } from '@angular/core';

import {
  AuthResult,
  AuthSession,
  AuthUserRole,
  LoginPayload,
  RegisterPayload,
  isValidAuthIdentifier,
} from './auth.model';

export const AUTH_STORAGE_KEY = 'finlares-auth-session';
const PROFILE_ROLE_STORAGE_KEY = 'finlares-profile-role';

function isAuthUserRole(value: unknown): value is AuthUserRole {
  return value === 'user' || value === 'analyst';
}

function isAuthSession(value: unknown): value is AuthSession {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate['id'] === 'string' &&
    typeof candidate['displayName'] === 'string' &&
    typeof candidate['identifier'] === 'string' &&
    isAuthUserRole(candidate['role']) &&
    typeof candidate['rememberMe'] === 'boolean' &&
    typeof candidate['createdAtIso'] === 'string'
  );
}

/**
 * Shared client-side authentication store for Release 1 (mock/localStorage adapter).
 * Structured with typed DTO/Model boundaries so a live REST API can replace it cleanly.
 */
@Service()
export class AuthStore {
  private readonly window = inject(DOCUMENT).defaultView;

  readonly session = signal<AuthSession | null>(this.readStored());
  readonly isAuthenticated = computed<boolean>(() => this.session() !== null);
  readonly currentUser = computed<AuthSession | null>(() => this.session());

  login(payload: LoginPayload): AuthResult {
    const identifier = payload.identifier.trim();
    if (!isValidAuthIdentifier(identifier)) {
      return { ok: false, error: 'لطفاً یک ایمیل یا شماره موبایل معتبر وارد کنید.' };
    }
    if (payload.password.length < 6) {
      return { ok: false, error: 'رمز عبور باید حداقل ۶ کاراکتر باشد.' };
    }

    const storedRole = this.readProfileRole();
    const derivedName = this.deriveDisplayName(identifier);
    const session: AuthSession = {
      id: `USR-${Date.now()}`,
      displayName: derivedName,
      identifier,
      role: storedRole,
      rememberMe: payload.rememberMe,
      createdAtIso: new Date().toISOString(),
    };

    this.persistSession(session);
    return { ok: true, session };
  }

  register(payload: RegisterPayload): AuthResult {
    const displayName = payload.displayName.trim();
    const identifier = payload.identifier.trim();

    if (displayName.length < 3) {
      return { ok: false, error: 'نام و نام خانوادگی باید حداقل ۳ کاراکتر باشد.' };
    }
    if (!isValidAuthIdentifier(identifier)) {
      return { ok: false, error: 'لطفاً یک ایمیل یا شماره موبایل معتبر وارد کنید.' };
    }
    if (payload.password.length < 6) {
      return { ok: false, error: 'رمز عبور باید حداقل ۶ کاراکتر باشد.' };
    }

    const role: AuthUserRole = payload.role ?? this.readProfileRole();
    const session: AuthSession = {
      id: `USR-${Date.now()}`,
      displayName,
      identifier,
      role,
      rememberMe: true,
      createdAtIso: new Date().toISOString(),
    };

    if (payload.role) {
      this.writeProfileRole(payload.role);
    }
    this.persistSession(session);
    return { ok: true, session };
  }

  logout(): void {
    this.session.set(null);
    this.removeFromStorage(this.window?.localStorage, AUTH_STORAGE_KEY);
    this.removeFromStorage(this.window?.sessionStorage, AUTH_STORAGE_KEY);
  }

  private persistSession(session: AuthSession): void {
    this.session.set(session);
    const serialized = JSON.stringify(session);
    if (session.rememberMe) {
      this.writeToStorage(this.window?.localStorage, AUTH_STORAGE_KEY, serialized);
      this.removeFromStorage(this.window?.sessionStorage, AUTH_STORAGE_KEY);
    } else {
      this.writeToStorage(this.window?.sessionStorage, AUTH_STORAGE_KEY, serialized);
      this.removeFromStorage(this.window?.localStorage, AUTH_STORAGE_KEY);
    }
  }

  private deriveDisplayName(identifier: string): string {
    if (identifier.includes('@')) {
      const localPart = identifier.split('@')[0] ?? 'کاربر فین‌لارس';
      return localPart.replace(/[._-]+/g, ' ').trim() || 'کاربر فین‌لارس';
    }
    return 'کاربر فین‌لارس';
  }

  private readStored(): AuthSession | null {
    return (
      this.readFromStorage(this.window?.localStorage, AUTH_STORAGE_KEY) ??
      this.readFromStorage(this.window?.sessionStorage, AUTH_STORAGE_KEY)
    );
  }

  private readFromStorage(storage: Storage | undefined, key: string): AuthSession | null {
    try {
      const raw = storage?.getItem(key);
      if (!raw) return null;
      const parsed: unknown = JSON.parse(raw);
      return isAuthSession(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }

  private writeToStorage(storage: Storage | undefined, key: string, value: string): void {
    try {
      storage?.setItem(key, value);
    } catch {
      // Storage may be unavailable (private mode, quota); in-memory signal still works.
    }
  }

  private removeFromStorage(storage: Storage | undefined, key: string): void {
    try {
      storage?.removeItem(key);
    } catch {
      // Ignore storage errors.
    }
  }

  private readProfileRole(): AuthUserRole {
    try {
      const raw = this.window?.localStorage.getItem(PROFILE_ROLE_STORAGE_KEY);
      return isAuthUserRole(raw) ? raw : 'user';
    } catch {
      return 'user';
    }
  }

  private writeProfileRole(role: AuthUserRole): void {
    try {
      this.window?.localStorage.setItem(PROFILE_ROLE_STORAGE_KEY, role);
    } catch {
      // Ignore storage errors.
    }
  }
}
