export type AuthMode = 'login' | 'register';

export type AuthUserRole = 'user' | 'analyst';

export interface AuthSession {
  readonly id: string;
  readonly displayName: string;
  readonly identifier: string;
  readonly role: AuthUserRole;
  readonly rememberMe: boolean;
  readonly createdAtIso: string;
}

export interface LoginPayload {
  readonly identifier: string;
  readonly password: string;
  readonly rememberMe: boolean;
}

export interface RegisterPayload {
  readonly displayName: string;
  readonly identifier: string;
  readonly role?: AuthUserRole;
  readonly password: string;
}

export interface AuthResult {
  readonly ok: boolean;
  readonly session?: AuthSession;
  readonly error?: string;
}

export function isValidAuthIdentifier(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const iranianMobilePattern = /^(\+98|0098|98|0)?9\d{9}$/;
  return emailPattern.test(trimmed) || iranianMobilePattern.test(trimmed.replace(/[\s-]/g, ''));
}

export function sanitizeReturnUrl(raw: string | null | undefined, fallback = '/profile'): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.startsWith('/auth')) {
    return fallback;
  }
  return trimmed;
}
