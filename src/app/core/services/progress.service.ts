import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserProgress, LessonProgress, TestResult } from '../models';

@Injectable({
  providedIn: 'root'
})
export class ProgressService {
  private readonly STORAGE_KEY = 'typing-master-progress';
  private userProgressSubject = new BehaviorSubject<UserProgress>(this.getDefaultUserProgress());
  public userProgress$ = this.userProgressSubject.asObservable();

  constructor() {
    this.loadProgress();
  }

  private getDefaultUserProgress(): UserProgress {
    return {
      userId: 'user-1',
      createdDate: new Date(),
      lastUpdatedDate: new Date(),
      lessonsProgress: [],
      testResults: [],
      currentWpm: 0,
      bestWpm: 0,
      overallAccuracy: 0,
      lessonsCompleted: 0,
      practiceStreak: 0,
      lastPracticeDate: new Date()
    };
  }

  loadProgress(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      const progress = JSON.parse(stored);
      this.userProgressSubject.next(progress);
    }
  }

  saveProgress(progress: UserProgress): void {
    progress.lastUpdatedDate = new Date();
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(progress));
    this.userProgressSubject.next(progress);
  }

  updateLessonProgress(lessonId: string, accuracy: number, wpm: number): void {
    const progress = this.userProgressSubject.value;
    let lessonProgress = progress.lessonsProgress.find(lp => lp.lessonId === lessonId);
    
    if (!lessonProgress) {
      lessonProgress = {
        lessonId,
        completed: accuracy >= 95,
        accuracy,
        wpm,
        lastAttemptDate: new Date(),
        attempts: 1
      };
      progress.lessonsProgress.push(lessonProgress);
    } else {
      lessonProgress.accuracy = accuracy;
      lessonProgress.wpm = wpm;
      lessonProgress.lastAttemptDate = new Date();
      lessonProgress.attempts++;
      lessonProgress.completed = accuracy >= 95;
    }

    progress.lessonsCompleted = progress.lessonsProgress.filter(lp => lp.completed).length;
    progress.practiceStreak = this.calculateStreak(progress);
    progress.lastPracticeDate = new Date();
    
    this.saveProgress(progress);
  }

  addTestResult(result: TestResult): void {
    const progress = this.userProgressSubject.value;
    progress.testResults.push(result);
    progress.currentWpm = result.wpm;
    
    if (result.wpm > progress.bestWpm) {
      progress.bestWpm = result.wpm;
    }

    progress.overallAccuracy = this.calculateAverageAccuracy(progress);
    progress.practiceStreak = this.calculateStreak(progress);
    progress.lastPracticeDate = new Date();
    
    this.saveProgress(progress);
  }

  private calculateAverageAccuracy(progress: UserProgress): number {
    if (progress.testResults.length === 0) return 0;
    const sum = progress.testResults.reduce((acc, test) => acc + test.accuracy, 0);
    return sum / progress.testResults.length;
  }

  private calculateStreak(progress: UserProgress): number {
    if (progress.testResults.length === 0) return 0;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let streak = 0;
    const sorted = [...progress.testResults].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    for (const result of sorted) {
      const resultDate = new Date(result.date);
      resultDate.setHours(0, 0, 0, 0);
      
      const expectedDate = new Date(today);
      expectedDate.setDate(expectedDate.getDate() - streak);
      
      if (resultDate.getTime() === expectedDate.getTime()) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  }

  getCurrentProgress(): UserProgress {
    return this.userProgressSubject.value;
  }

  getCurrentProgressObservable(): Observable<UserProgress> {
    return this.userProgress$;
  }

  resetProgress(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    this.userProgressSubject.next(this.getDefaultUserProgress());
  }
}
