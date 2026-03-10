import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProgressService } from '../../core/services/progress.service';
import { UserProgress } from '../../core/models';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {
  userProgress: UserProgress | null = null;
  private destroy$ = new Subject<void>();
  Math = Math;

  constructor(private progressService: ProgressService) {}

  ngOnInit(): void {
    this.progressService.getCurrentProgressObservable()
      .pipe(takeUntil(this.destroy$))
      .subscribe(progress => {
        this.userProgress = progress;
      });
  }

  get recentTests() {
    if (!this.userProgress) return [];
    return this.userProgress.testResults
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
  }

  get wpmTrend() {
    if (!this.userProgress || this.userProgress.testResults.length < 2) return 0;
    const recent = this.userProgress.testResults.slice(-5);
    const firstWpm = recent[0].wpm;
    const lastWpm = recent[recent.length - 1].wpm;
    return lastWpm - firstWpm;
  }

  get averageWpmLast5() {
    if (!this.userProgress || this.userProgress.testResults.length === 0) return 0;
    const recent = this.userProgress.testResults.slice(-5);
    const sum = recent.reduce((acc, test) => acc + test.wpm, 0);
    return Math.round(sum / recent.length);
  }

  getWpmColor(wpm: number): string {
    if (wpm >= 60) return 'text-green-600 dark:text-green-400';
    if (wpm >= 40) return 'text-blue-600 dark:text-blue-400';
    if (wpm >= 20) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  }

  getAccuracyColor(accuracy: number): string {
    if (accuracy >= 95) return 'text-green-600 dark:text-green-400';
    if (accuracy >= 85) return 'text-blue-600 dark:text-blue-400';
    if (accuracy >= 70) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  }

  resetProgress(): void {
    if (confirm('Are you sure you want to reset all your progress? This cannot be undone.')) {
      this.progressService.resetProgress();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
