import { DOCUMENT, Service, computed, inject, signal } from '@angular/core';

export type RiskProfileId = 'low' | 'medium' | 'high';

export interface StoredRiskProfile {
  readonly profileId: RiskProfileId;
  readonly score: number;
  readonly maxScore: number;
  readonly completedAtIso: string;
}

const STORAGE_KEY = 'finlares-risk-profile';

function isRiskProfileId(value: unknown): value is RiskProfileId {
  return value === 'low' || value === 'medium' || value === 'high';
}

function isStoredRiskProfile(value: unknown): value is StoredRiskProfile {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    isRiskProfileId(candidate['profileId']) &&
    typeof candidate['score'] === 'number' &&
    typeof candidate['maxScore'] === 'number' &&
    typeof candidate['completedAtIso'] === 'string'
  );
}

/**
 * Shared client-side store persisting the user's experimental risk profile.
 * Lives in `core/services` so `/risk-assessment` and `/portfolio` stay decoupled.
 */
@Service()
export class RiskProfileStore {
  private readonly window = inject(DOCUMENT).defaultView;

  readonly savedProfile = signal<StoredRiskProfile | null>(this.readStored());
  readonly profileId = computed<RiskProfileId | null>(() => this.savedProfile()?.profileId ?? null);

  saveProfile(profile: StoredRiskProfile): void {
    this.savedProfile.set(profile);
    this.writeStored(profile);
  }

  setProfileId(profileId: RiskProfileId): void {
    const existing = this.savedProfile();
    const updated: StoredRiskProfile = {
      profileId,
      score: existing?.profileId === profileId ? existing.score : 0,
      maxScore: existing?.maxScore ?? 15,
      completedAtIso: new Date().toISOString(),
    };
    this.saveProfile(updated);
  }

  clear(): void {
    this.savedProfile.set(null);
    try {
      this.window?.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage may be unavailable (private mode, quota).
    }
  }

  private readStored(): StoredRiskProfile | null {
    try {
      const raw = this.window?.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed: unknown = JSON.parse(raw);
      return isStoredRiskProfile(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }

  private writeStored(profile: StoredRiskProfile): void {
    try {
      this.window?.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Storage may be unavailable; in-memory signal state still applies.
    }
  }
}
