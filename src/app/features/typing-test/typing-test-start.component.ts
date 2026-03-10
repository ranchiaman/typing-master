import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { TypingTestService } from '../../core/services/typing-test.service';
import { ProgressService } from '../../core/services/progress.service';
import { TypingEngineComponent } from '../../shared/components/typing-engine.component';
import { TypingTest, TestResult } from '../../core/models';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-typing-test-start',
  standalone: true,
  imports: [CommonModule, RouterModule, TypingEngineComponent],
  templateUrl: './typing-test-start.component.html',
  styleUrls: ['./typing-test-start.component.css']
})
export class TypingTestStartComponent implements OnInit, OnDestroy {
  test: TypingTest | null = null;
  duration: number = 30;
  type: 'words' | 'quotes' | 'paragraphs' = 'words';
  showResults = false;
  testResults: any = null;
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private typingTestService: TypingTestService,
    private progressService: ProgressService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.pipe(takeUntil(this.destroy$)).subscribe(params => {
      this.duration = parseInt(params['duration']) || 30;
      this.type = params['type'] || 'words';
      this.loadTest();
    });
  }

  private loadTest(): void {
    this.typingTestService.getRandomTest(this.duration, this.type)
      .pipe(takeUntil(this.destroy$))
      .subscribe(test => {
        this.test = test;
      });
  }

  onTestComplete(results: any): void {
    this.testResults = results;
    this.showResults = true;

    // Save test result
    const testResult: TestResult = {
      id: this.generateId(),
      testId: this.test?.id || '',
      duration: this.duration,
      wpm: results.wpm,
      accuracy: results.accuracy,
      correctChars: results.correctChars,
      incorrectChars: results.incorrectChars,
      totalCharsTyped: results.totalCharsTyped,
      totalCharsExpected: results.totalCharsExpected,
      errors: results.errors,
      date: new Date(),
      timeTaken: results.timeTaken
    };

    this.progressService.addTestResult(testResult);
  }

  restartTest(): void {
    this.showResults = false;
    this.testResults = null;
    this.loadTest();
  }

  private generateId(): string {
    return `test-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
