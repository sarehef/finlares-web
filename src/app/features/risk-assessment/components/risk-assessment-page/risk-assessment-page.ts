import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RiskProfileStore } from '../../../../core/services/risk-profile-store';
import { DisclaimerBanner } from '../../../../shared/components/disclaimer-banner/disclaimer-banner';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number.pipe';
import {
  RiskProfileResult,
  calculateTotalScore,
  resolveRiskProfileId,
} from '../../models/risk-assessment.model';
import { RiskAssessmentData } from '../../services/risk-assessment-data';

/** Interactive risk assessment questionnaire persisting profile in RiskProfileStore. */
@Component({
  selector: 'app-risk-assessment-page',
  imports: [RouterLink, DisclaimerBanner, FaNumberPipe],
  templateUrl: './risk-assessment-page.html',
  styleUrl: './risk-assessment-page.scss',
})
export default class RiskAssessmentPage {
  private readonly data = inject(RiskAssessmentData);
  private readonly riskStore = inject(RiskProfileStore);

  protected readonly questions = this.data.questions;
  protected readonly maxScore = this.data.maxScore;

  protected readonly answers = signal<Readonly<Record<string, number>>>({});
  protected readonly submitAttempted = signal(false);

  protected readonly answeredCount = computed(
    () => this.questions.filter((q) => this.answers()[q.id] !== undefined).length,
  );

  protected readonly progressPercent = computed(() =>
    Math.round((this.answeredCount() / this.questions.length) * 100),
  );

  protected readonly missingQuestions = computed(() =>
    this.questions.filter((q) => this.answers()[q.id] === undefined),
  );

  protected readonly savedProfile = this.riskStore.savedProfile;

  protected readonly activeResult = computed<RiskProfileResult | null>(() => {
    const saved = this.savedProfile();
    if (!saved) return null;
    return this.data.profiles[saved.profileId];
  });

  protected selectOption(questionId: string, score: number): void {
    this.answers.update((current) => ({ ...current, [questionId]: score }));
  }

  protected isSelected(questionId: string, score: number): boolean {
    return this.answers()[questionId] === score;
  }

  protected isQuestionInvalid(questionId: string): boolean {
    return this.submitAttempted() && this.answers()[questionId] === undefined;
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitAttempted.set(true);

    if (this.missingQuestions().length > 0) {
      return;
    }

    const score = calculateTotalScore(this.questions, this.answers());
    const profileId = resolveRiskProfileId(score);
    this.riskStore.saveProfile({
      profileId,
      score,
      maxScore: this.maxScore,
      completedAtIso: new Date().toISOString(),
    });
  }

  protected retakeAssessment(): void {
    this.riskStore.clear();
    this.answers.set({});
    this.submitAttempted.set(false);
  }

  protected badgeClassFor(tone: RiskProfileResult['badgeTone']): string {
    return `text-bg-${tone}`;
  }
}
