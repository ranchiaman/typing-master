import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { LessonService } from '../../core/services/lesson.service';
import { ProgressService } from '../../core/services/progress.service';
import { TypingEngineComponent } from '../../shared/components/typing-engine.component';
import { Lesson } from '../../core/models';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-lesson-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, TypingEngineComponent],
  templateUrl: './lesson-detail.component.html',
  styleUrls: ['./lesson-detail.component.css']
})
export class LessonDetailComponent implements OnInit, OnDestroy {
  lesson: Lesson | null = null;
  nextLesson: Lesson | undefined;
  previousLesson: Lesson | undefined;
  showResults = false;
  testResults: any = null;
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private lessonService: LessonService,
    private progressService: ProgressService
  ) {}

  ngOnInit(): void {
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe(params => {
      const lessonId = params['id'];
      this.lessonService.getLessonById(lessonId)
        .pipe(takeUntil(this.destroy$))
        .subscribe(lesson => {
          if (lesson) {
            this.lesson = lesson;
            this.nextLesson = this.lessonService.getNextLesson(lessonId);
            this.previousLesson = this.lessonService.getPreviousLesson(lessonId);
          }
        });
    });
  }

  onLessonComplete(results: any): void {
    if (!this.lesson) return;

    this.testResults = results;
    this.showResults = true;

    // Save progress
    this.progressService.updateLessonProgress(
      this.lesson.id,
      results.accuracy,
      results.wpm
    );

    // Mark lesson as complete if accuracy >= 95%
    if (results.accuracy >= 95) {
      this.lessonService.markLessonComplete(this.lesson.id);
      // Unlock next lesson
      if (this.nextLesson) {
        this.lessonService.unlockLesson(this.nextLesson.id);
      }
    }
  }

  restartLesson(): void {
    this.showResults = false;
    this.testResults = null;
  }

  getLevelColor(level: string): string {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
