import { DOCUMENT, Service, computed, inject, signal } from '@angular/core';

import { AuthStore } from '../../../core/auth/auth-store';
import {
  ANALYST_NAV_SECTION,
  AccountInfo,
  AnalystMetricsSummary,
  AnalystOwnedSignal,
  AnalystQualificationSummary,
  COMMON_NAV_SECTION,
  CreateSignalInput,
  FollowedAnalystSummary,
  NotificationPreferences,
  ProfileNavSection,
  ProfileRole,
  RecentActivityItem,
  SubscriptionInvoice,
  USER_NAV_SECTION,
  computeAnalystMetrics,
  computeAnalystQualification,
  computeRiskReward,
  formatPersianDateTime,
} from '../models/profile.model';
import { ProfileMockData } from './profile-mock-data';

const ROLE_STORAGE_KEY = 'finlares-profile-role';
const PREFS_STORAGE_KEY = 'finlares-profile-prefs';
const SIGNALS_STORAGE_KEY = 'finlares-profile-analyst-signals';

function isProfileRole(value: unknown): value is ProfileRole {
  return value === 'user' || value === 'analyst';
}

/**
 * Route-scoped signal store powering `/profile` and all its child pages.
 * Persists demo role, preferences, and analyst signals in `localStorage`.
 */
@Service({ autoProvided: false })
export class ProfileStore {
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly mockData = inject(ProfileMockData);
  private readonly auth = inject(AuthStore);

  readonly role = signal<ProfileRole>(this.readRole());

  readonly accounts = signal<Readonly<Record<ProfileRole, AccountInfo>>>(
    this.mockData.defaultAccounts,
  );

  readonly activeAccount = computed<AccountInfo>(() => {
    const base = this.accounts()[this.role()];
    const session = this.auth.currentUser();
    if (!session) return base;
    const isEmail = session.identifier.includes('@');
    const words = session.displayName.split(/\s+/).filter(Boolean);
    const initials =
      words.length >= 2
        ? `${words[0][0]}\u200C${words[1][0]}`
        : session.displayName.slice(0, 2);
    return {
      ...base,
      displayName: session.displayName,
      initials,
      email: isEmail ? session.identifier : base.email,
      phone: isEmail ? base.phone : session.identifier,
    };
  });

  readonly navSections = computed<readonly ProfileNavSection[]>(() => [
    COMMON_NAV_SECTION,
    this.role() === 'analyst' ? ANALYST_NAV_SECTION : USER_NAV_SECTION,
  ]);

  readonly preferences = signal<NotificationPreferences>(this.readPreferences());
  readonly activities = signal<readonly RecentActivityItem[]>(this.mockData.initialActivities);
  readonly followedAnalysts = signal<readonly FollowedAnalystSummary[]>(
    this.mockData.initialFollowedAnalysts,
  );
  readonly invoices: readonly SubscriptionInvoice[] = this.mockData.invoices;
  readonly earningsHistory = this.mockData.earningsHistory;

  readonly analystSignals = signal<readonly AnalystOwnedSignal[]>(this.readSignals());

  readonly analystMetrics = computed<AnalystMetricsSummary>(() =>
    computeAnalystMetrics(this.analystSignals(), 9.4, 18_500_000, 84, 342),
  );

  readonly analystQualification = computed<AnalystQualificationSummary>(() =>
    computeAnalystQualification(this.analystMetrics()),
  );

  readonly activePlanLabel = signal<string>('پایه');

  setRole(nextRole: ProfileRole): void {
    if (this.role() === nextRole) return;
    this.role.set(nextRole);
    this.writeStorage(ROLE_STORAGE_KEY, nextRole);
  }

  updateAccount(patch: Partial<Pick<AccountInfo, 'displayName' | 'email' | 'phone' | 'specialtyTitle' | 'bio'>>): void {
    const activeRole = this.role();
    const current = this.accounts()[activeRole];
    const displayName = patch.displayName?.trim() || current.displayName;
    const words = displayName.split(/\s+/).filter(Boolean);
    const initials =
      words.length >= 2
        ? `${words[0][0]}\u200C${words[1][0]}`
        : displayName.slice(0, 2);

    this.accounts.update((all) => ({
      ...all,
      [activeRole]: {
        ...current,
        ...patch,
        displayName,
        initials,
      },
    }));
  }

  updatePreferences(next: NotificationPreferences): void {
    this.preferences.set(next);
    this.writeStorage(PREFS_STORAGE_KEY, JSON.stringify(next));
  }

  toggleAnalystAlert(analystId: string): void {
    this.followedAnalysts.update((list) =>
      list.map((analyst) =>
        analyst.id === analystId
          ? { ...analyst, alertsEnabled: !analyst.alertsEnabled }
          : analyst,
      ),
    );
  }

  unfollowAnalyst(analystId: string): void {
    this.followedAnalysts.update((list) => list.filter((analyst) => analyst.id !== analystId));
  }

  publishSignal(input: CreateSignalInput): AnalystOwnedSignal {
    const nowIso = new Date().toISOString();
    const nextNumber = this.analystSignals().length + 1;
    const newSignal: AnalystOwnedSignal = {
      id: `SIG-1405-${String(nextNumber).padStart(3, '0')}`,
      symbol: input.symbol.trim(),
      symbolName: input.symbolName.trim() || input.symbol.trim(),
      isLatinSymbol: input.isLatinSymbol,
      market: input.market,
      direction: input.direction,
      targetPrice: input.targetPrice.trim(),
      stopPrice: input.stopPrice.trim(),
      takeProfitPct: input.takeProfitPct,
      stopLossPct: input.stopLossPct,
      riskReward: computeRiskReward(input.takeProfitPct, input.stopLossPct),
      priceToman: input.priceToman,
      horizonLabel: input.horizonLabel.trim() || 'کوتاه‌مدت (۱ تا ۲ هفته)',
      status: 'active',
      originalNote: input.originalNote.trim(),
      modificationNote: null,
      createdAtIso: nowIso,
      createdAtLabel: formatPersianDateTime(nowIso),
      modifiedAtLabel: null,
    };

    const updated = [newSignal, ...this.analystSignals()];
    this.analystSignals.set(updated);
    this.writeStorage(SIGNALS_STORAGE_KEY, JSON.stringify(updated));
    return newSignal;
  }

  modifySignal(id: string, note: string): void {
    const trimmed = note.trim();
    if (!trimmed) return;
    const nowLabel = formatPersianDateTime(new Date().toISOString());
    const updated = this.analystSignals().map((sig) =>
      sig.id === id
        ? {
            ...sig,
            status: 'modified' as const,
            modificationNote: trimmed,
            modifiedAtLabel: nowLabel,
          }
        : sig,
    );
    this.analystSignals.set(updated);
    this.writeStorage(SIGNALS_STORAGE_KEY, JSON.stringify(updated));
  }

  cancelSignal(id: string, reason: string): void {
    const nowLabel = formatPersianDateTime(new Date().toISOString());
    const trimmed = reason.trim() || 'لغو توسط تحلیلگر پیش از رسیدن به هدف.';
    const updated = this.analystSignals().map((sig) =>
      sig.id === id
        ? {
            ...sig,
            status: 'canceled' as const,
            modificationNote: trimmed,
            modifiedAtLabel: nowLabel,
          }
        : sig,
    );
    this.analystSignals.set(updated);
    this.writeStorage(SIGNALS_STORAGE_KEY, JSON.stringify(updated));
  }

  resetDemoState(): void {
    this.preferences.set(this.mockData.defaultPreferences);
    this.analystSignals.set(this.mockData.initialAnalystSignals);
    this.followedAnalysts.set(this.mockData.initialFollowedAnalysts);
    this.removeStorage(PREFS_STORAGE_KEY);
    this.removeStorage(SIGNALS_STORAGE_KEY);
  }

  private readRole(): ProfileRole {
    try {
      const raw = this.window?.localStorage.getItem(ROLE_STORAGE_KEY);
      return isProfileRole(raw) ? raw : 'user';
    } catch {
      return 'user';
    }
  }

  private readPreferences(): NotificationPreferences {
    try {
      const raw = this.window?.localStorage.getItem(PREFS_STORAGE_KEY);
      if (!raw) return this.mockData.defaultPreferences;
      const parsed = JSON.parse(raw) as Partial<NotificationPreferences>;
      return {
        signalStatusAlerts:
          typeof parsed.signalStatusAlerts === 'boolean'
            ? parsed.signalStatusAlerts
            : this.mockData.defaultPreferences.signalStatusAlerts,
        weeklyDigestEmail:
          typeof parsed.weeklyDigestEmail === 'boolean'
            ? parsed.weeklyDigestEmail
            : this.mockData.defaultPreferences.weeklyDigestEmail,
        telegramAlerts:
          typeof parsed.telegramAlerts === 'boolean'
            ? parsed.telegramAlerts
            : this.mockData.defaultPreferences.telegramAlerts,
        securityLoginAlerts:
          typeof parsed.securityLoginAlerts === 'boolean'
            ? parsed.securityLoginAlerts
            : this.mockData.defaultPreferences.securityLoginAlerts,
      };
    } catch {
      return this.mockData.defaultPreferences;
    }
  }

  private readSignals(): readonly AnalystOwnedSignal[] {
    try {
      const raw = this.window?.localStorage.getItem(SIGNALS_STORAGE_KEY);
      if (!raw) return this.mockData.initialAnalystSignals;
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0
        ? (parsed as AnalystOwnedSignal[])
        : this.mockData.initialAnalystSignals;
    } catch {
      return this.mockData.initialAnalystSignals;
    }
  }

  private writeStorage(key: string, value: string): void {
    try {
      this.window?.localStorage.setItem(key, value);
    } catch {
      // Storage may be unavailable (private mode, quota).
    }
  }

  private removeStorage(key: string): void {
    try {
      this.window?.localStorage.removeItem(key);
    } catch {
      // Ignore storage errors.
    }
  }
}
