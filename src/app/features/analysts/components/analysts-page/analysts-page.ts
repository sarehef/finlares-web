import { Component, OnInit, inject } from '@angular/core';

import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { AnalystsStore } from '../../services/analysts-store';
import { AnalystCard } from '../analyst-card/analyst-card';

/** Overview page for `/analysts`: KPI summary + compact square analyst cards. */
@Component({
  selector: 'app-analysts-page',
  imports: [AnalystCard, EmptyState, FaNumberPipe],
  templateUrl: './analysts-page.html',
})
export default class AnalystsPage implements OnInit {
  protected readonly store = inject(AnalystsStore);

  ngOnInit(): void {
    this.store.load();
  }
}
