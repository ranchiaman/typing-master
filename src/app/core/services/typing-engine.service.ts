import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, interval } from 'rxjs';
import { takeUntil, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TypingEngineService {
  private charPositionSubject = new BehaviorSubject<number>(0);
  private correctCharsSubject = new BehaviorSubject<number>(0);
  private incorrectCharsSubject = new BehaviorSubject<number>(0);
  private totalCharsTypedSubject = new BehaviorSubject<number>(0);
  private wpmSubject = new BehaviorSubject<number>(0);
  private accuracySubject = new BehaviorSubject<number>(100);
  private elapsedTimeSubject = new BehaviorSubject<number>(0);
  private isActiveSubject = new BehaviorSubject<boolean>(false);
  private destroy$ = new Subject<void>();

  public charPosition$ = this.charPositionSubject.asObservable();
  public correctChars$ = this.correctCharsSubject.asObservable();
  public incorrectChars$ = this.incorrectCharsSubject.asObservable();
  public totalCharsTyped$ = this.totalCharsTypedSubject.asObservable();
  public wpm$ = this.wpmSubject.asObservable();
  public accuracy$ = this.accuracySubject.asObservable();
  public elapsedTime$ = this.elapsedTimeSubject.asObservable();
  public isActive$ = this.isActiveSubject.asObservable();

  constructor() {
    this.startTimer();
  }

  reset(): void {
    this.charPositionSubject.next(0);
    this.correctCharsSubject.next(0);
    this.incorrectCharsSubject.next(0);
    this.totalCharsTypedSubject.next(0);
    this.wpmSubject.next(0);
    this.accuracySubject.next(100);
    this.elapsedTimeSubject.next(0);
    this.isActiveSubject.next(false);
  }

  handleKeyPress(expectedText: string, typedChar: string): void {
    if (!this.isActiveSubject.value) {
      this.isActiveSubject.next(true);
    }

    const position = this.charPositionSubject.value;
    let correctChars = this.correctCharsSubject.value;
    let incorrectChars = this.incorrectCharsSubject.value;
    const totalCharsTyped = this.totalCharsTypedSubject.value + 1;

    if (typedChar === expectedText[position]) {
      correctChars++;
    } else {
      incorrectChars++;
    }

    this.charPositionSubject.next(position + 1);
    this.correctCharsSubject.next(correctChars);
    this.incorrectCharsSubject.next(incorrectChars);
    this.totalCharsTypedSubject.next(totalCharsTyped);

    this.updateMetrics(correctChars, totalCharsTyped);
  }

  handleBackspace(expectedText: string): void {
    const position = this.charPositionSubject.value;
    if (position > 0) {
      const newPosition = position - 1;
      const currentChar = expectedText[newPosition];
      
      let correctChars = this.correctCharsSubject.value;
      let incorrectChars = this.incorrectCharsSubject.value;
      
      // We need to track what was typed before to properly update counts
      // This is a simplified version - in production, you'd track all keystrokes
      
      this.charPositionSubject.next(newPosition);
      this.updateMetrics(correctChars, this.totalCharsTypedSubject.value);
    }
  }

  private updateMetrics(correctChars: number, totalCharsTyped: number): void {
    const elapsedSeconds = this.elapsedTimeSubject.value;
    const elapsedMinutes = elapsedSeconds / 60;

    // WPM calculation: (correct characters / 5) / minutes
    const wpm = elapsedMinutes > 0 ? (correctChars / 5) / elapsedMinutes : 0;
    this.wpmSubject.next(Math.round(wpm));

    // Accuracy calculation
    const accuracy = totalCharsTyped > 0 ? (correctChars / totalCharsTyped) * 100 : 100;
    this.accuracySubject.next(Math.round(accuracy));
  }

  private startTimer(): void {
    interval(1000)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        if (this.isActiveSubject.value) {
          const newTime = this.elapsedTimeSubject.value + 1;
          this.elapsedTimeSubject.next(newTime);
          
          const correctChars = this.correctCharsSubject.value;
          const totalCharsTyped = this.totalCharsTypedSubject.value;
          this.updateMetrics(correctChars, totalCharsTyped);
        }
      });
  }

  getMetrics() {
    return {
      position: this.charPositionSubject.value,
      correctChars: this.correctCharsSubject.value,
      incorrectChars: this.incorrectCharsSubject.value,
      totalCharsTyped: this.totalCharsTypedSubject.value,
      wpm: this.wpmSubject.value,
      accuracy: this.accuracySubject.value,
      elapsedTime: this.elapsedTimeSubject.value
    };
  }

  calculateFinalMetrics(expectedChars: number): any {
    const correctChars = this.correctCharsSubject.value;
    const incorrectChars = this.incorrectCharsSubject.value;
    const totalCharsTyped = this.totalCharsTypedSubject.value;
    const elapsedSeconds = this.elapsedTimeSubject.value;
    const elapsedMinutes = elapsedSeconds / 60;

    const wpm = elapsedMinutes > 0 ? Math.round((correctChars / 5) / elapsedMinutes) : 0;
    const accuracy = totalCharsTyped > 0 ? Math.round((correctChars / totalCharsTyped) * 100) : 0;
    const errors = incorrectChars;

    return {
      wpm,
      accuracy,
      correctChars,
      incorrectChars,
      totalCharsTyped,
      totalCharsExpected: expectedChars,
      errors,
      timeTaken: elapsedSeconds
    };
  }

  stop(): void {
    this.isActiveSubject.next(false);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
