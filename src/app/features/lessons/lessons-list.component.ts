import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LessonService } from '../../core/services/lesson.service';
import { ProgressService } from '../../core/services/progress.service';
import { Lesson, LessonProgress } from '../../core/models';

@Component({
  selector: 'app-lessons-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './lessons-list.component.html',
  styleUrls: ['./lessons-list.component.css']
})
export class LessonsListComponent implements OnInit {
  lessons: Lesson[] = [];
  lessonProgress: { [key: string]: LessonProgress } = {};
  selectedLevel: 'all' | 'beginner' | 'intermediate' | 'advanced' = 'all';
  levels = ['all', 'beginner', 'intermediate', 'advanced'] as const;

  constructor(
    private lessonService: LessonService,
    private progressService: ProgressService
  ) {}

  ngOnInit(): void {
    this.lessonService.getLessons().subscribe(lessons => {
      this.lessons = lessons;
    });

    this.progressService.getCurrentProgressObservable().subscribe(progress => {
      progress.lessonsProgress.forEach(lp => {
        this.lessonProgress[lp.lessonId] = lp;
      });
    });
  }

  get filteredLessons(): Lesson[] {
    if (this.selectedLevel === 'all') {
      return this.lessons;
    }
    return this.lessons.filter(l => l.level === this.selectedLevel);
  }

  getLessonProgress(lessonId: string): LessonProgress | undefined {
    return this.lessonProgress[lessonId];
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

  getLevelLabel(level: string): string {
    return level.charAt(0).toUpperCase() + level.slice(1);
  }

  filterByLevel(level: 'all' | 'beginner' | 'intermediate' | 'advanced'): void {
    this.selectedLevel = level;
  }

  canStartLesson(lesson: Lesson): boolean {
    return lesson.isUnlocked;
  }

  getProgressPercentage(lessonId: string): number {
    const progress = this.lessonProgress[lessonId];
    if (!progress) return 0;
    return progress.completed ? 100 : (progress.accuracy || 0);
  }
}
