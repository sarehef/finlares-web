import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { FeedData } from '../../services/feed-data';
import { FeedStore } from '../../services/feed-store';
import FeedPage from './feed-page';

describe('FeedPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedPage],
      providers: [provideRouter([]), FeedData, FeedStore],
    }).compileComponents();
  });

  it('should render all 4 articles on a single page without pagination', async () => {
    const fixture = TestBed.createComponent(FeedPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const articles = el.querySelectorAll('article');
    expect(articles.length).toBe(4);
    expect(el.querySelector('nav[aria-label="صفحه‌بندی مقالات"]')).toBeNull();

    const firstImg = articles[0].querySelector<HTMLImageElement>('img.fl-article-cover__img');
    expect(firstImg).not.toBeNull();
    expect(firstImg!.getAttribute('src')).toMatch(/^assets\/images\/feed\/cover-.*\.png$/);
    expect(firstImg!.getAttribute('alt')?.trim().length).toBeGreaterThan(0);
  });

  it('should filter by category', async () => {
    const fixture = TestBed.createComponent(FeedPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const store = TestBed.inject(FeedStore);

    const goldBtn = Array.from(el.querySelectorAll<HTMLButtonElement>('button')).find(
      (b) => b.textContent?.trim() === 'طلای آنلاین',
    );
    goldBtn!.click();
    await fixture.whenStable();

    expect(store.safeCurrentPage()).toBe(1);
    const rendered = el.querySelectorAll('article');
    expect(rendered.length).toBe(1);
  });

  it('should filter by search query and toggle bookmarks', async () => {
    const fixture = TestBed.createComponent(FeedPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const firstBookmarkBtn = el.querySelector<HTMLButtonElement>('article .fl-bookmark-btn');
    expect(firstBookmarkBtn).not.toBeNull();
    firstBookmarkBtn!.click();
    await fixture.whenStable();

    const bookmarkFilterBtn = el.querySelector<HTMLButtonElement>('.fl-bookmark-filter-btn');
    expect(bookmarkFilterBtn).not.toBeNull();
    bookmarkFilterBtn!.click();
    await fixture.whenStable();

    expect(el.querySelectorAll('article').length).toBe(1);

    const searchInput = el.querySelector<HTMLInputElement>('#feed-search');
    searchInput!.value = 'عبارت-ناموجود-تست';
    searchInput!.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(el.querySelectorAll('article').length).toBe(0);
  });
});
