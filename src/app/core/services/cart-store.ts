import { DOCUMENT, Service, computed, inject, signal } from '@angular/core';

export type CartItemKind = 'signal' | 'product';

export interface CartItem {
  readonly id: string;
  readonly kind: CartItemKind;
  readonly title: string;
  readonly subtitle?: string;
  readonly meta?: string;
  readonly priceToman?: number;
}

const STORAGE_KEY = 'finlares-cart-items';

function isCartItemKind(value: unknown): value is CartItemKind {
  return value === 'signal' || value === 'product';
}

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate['id'] === 'string' &&
    isCartItemKind(candidate['kind']) &&
    typeof candidate['title'] === 'string' &&
    (candidate['subtitle'] === undefined || typeof candidate['subtitle'] === 'string') &&
    (candidate['meta'] === undefined || typeof candidate['meta'] === 'string') &&
    (candidate['priceToman'] === undefined ||
      (typeof candidate['priceToman'] === 'number' && Number.isFinite(candidate['priceToman'])))
  );
}

/**
 * Shared client-side shopping cart store persisting selected purchasable items
 * (marketplace signals or any future product). Lives in `core/services` so the
 * header badge and any feature page share one reactive source of truth.
 */
@Service()
export class CartStore {
  private readonly window = inject(DOCUMENT).defaultView;

  readonly items = signal<readonly CartItem[]>(this.readStored());
  readonly count = computed<number>(() => this.items().length);
  readonly itemIds = computed<readonly string[]>(() => this.items().map((item) => item.id));

  has(id: string): boolean {
    return this.items().some((item) => item.id === id);
  }

  add(item: CartItem): void {
    if (this.has(item.id)) return;
    this.updateItems([...this.items(), item]);
  }

  remove(id: string): void {
    if (!this.has(id)) return;
    this.updateItems(this.items().filter((item) => item.id !== id));
  }

  toggle(item: CartItem): void {
    if (this.has(item.id)) {
      this.remove(item.id);
    } else {
      this.add(item);
    }
  }

  clear(): void {
    if (this.items().length === 0) return;
    this.items.set([]);
    try {
      this.window?.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage may be unavailable (private mode, quota).
    }
  }

  private updateItems(next: readonly CartItem[]): void {
    this.items.set(next);
    this.writeStored(next);
  }

  private readStored(): readonly CartItem[] {
    try {
      const raw = this.window?.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(isCartItem);
    } catch {
      return [];
    }
  }

  private writeStored(items: readonly CartItem[]): void {
    try {
      this.window?.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage may be unavailable; in-memory signal state still applies.
    }
  }
}
