import { TestBed } from '@angular/core/testing';

import { FeedData } from '../../services/feed-data';
import FeedPage from './feed-page';

describe('FeedPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedPage],
      providers: [FeedData],
    }).compileComponents();
  });

  it('should render all articles and filter by category', async () => {
    const fixture = TestBed.createComponent(FeedPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('article').length).toBe(6);

    const goldBtn = Array.from(el.querySelectorAll<HTMLButtonElement>('button')).find((b) =>
      b.textContent?.trim() === 'طلای آنلاین',
    );
    goldBtn!.click();
    await fixture.whenStable();

    expect(el.querySelectorAll('article').length).toBe(1);
  });
});
