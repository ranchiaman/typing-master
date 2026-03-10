import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Lesson } from '../models';
import { LESSONS } from '../utils';

@Injectable({
  providedIn: 'root'
})
export class LessonService {
  private lessonsSubject = new BehaviorSubject<Lesson[]>([]);
  public lessons$ = this.lessonsSubject.asObservable();

  constructor() {
    this.initializeLessons();
  }

  private initializeLessons(): void {
    this.lessonsSubject.next(LESSONS);
  }

  getLessons(): Observable<Lesson[]> {
    return this.lessons$;
  }

  getLessonById(id: string): Observable<Lesson | undefined> {
    return new Observable(observer => {
      const lessons = this.lessonsSubject.value;
      observer.next(lessons.find(lesson => lesson.id === id));
      observer.complete();
    });
  }

  getCurrentUnlockedLessons(): Lesson[] {
    return this.lessonsSubject.value.filter(lesson => lesson.isUnlocked);
  }

  unlockLesson(lessonId: string): void {
    const lessons = this.lessonsSubject.value;
    const lesson = lessons.find(l => l.id === lessonId);
    if (lesson) {
      lesson.isUnlocked = true;
      this.lessonsSubject.next([...lessons]);
    }
  }

  markLessonComplete(lessonId: string): void {
    const lessons = this.lessonsSubject.value;
    const lesson = lessons.find(l => l.id === lessonId);
    if (lesson) {
      lesson.isCompleted = true;
      // Unlock next lesson if exists
      const currentIndex = lessons.indexOf(lesson);
      if (currentIndex < lessons.length - 1) {
        lessons[currentIndex + 1].isUnlocked = true;
      }
      this.lessonsSubject.next([...lessons]);
    }
  }

  getNextLesson(currentLessonId: string): Lesson | undefined {
    const lessons = this.lessonsSubject.value;
    const currentIndex = lessons.findIndex(l => l.id === currentLessonId);
    if (currentIndex < lessons.length - 1) {
      return lessons[currentIndex + 1];
    }
    return undefined;
  }

  getPreviousLesson(currentLessonId: string): Lesson | undefined {
    const lessons = this.lessonsSubject.value;
    const currentIndex = lessons.findIndex(l => l.id === currentLessonId);
    if (currentIndex > 0) {
      return lessons[currentIndex - 1];
    }
    return undefined;
  }
}
