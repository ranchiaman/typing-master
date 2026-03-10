import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { TypingTest } from '../models';
import { TYPING_TESTS } from '../utils';

@Injectable({
  providedIn: 'root'
})
export class TypingTestService {
  private testsSubject = new BehaviorSubject<TypingTest[]>([]);
  public tests$ = this.testsSubject.asObservable();

  constructor() {
    this.initializeTests();
  }

  private initializeTests(): void {
    this.testsSubject.next(TYPING_TESTS);
  }

  getTests(): Observable<TypingTest[]> {
    return this.tests$;
  }

  getTestById(id: string): Observable<TypingTest | undefined> {
    return new Observable(observer => {
      const tests = this.testsSubject.value;
      observer.next(tests.find(test => test.id === id));
      observer.complete();
    });
  }

  getRandomTest(duration: number, type: 'words' | 'quotes' | 'paragraphs'): Observable<TypingTest> {
    return new Observable(observer => {
      const tests = this.testsSubject.value.filter(t => t.duration === duration && t.type === type);
      if (tests.length > 0) {
        const randomTest = tests[Math.floor(Math.random() * tests.length)];
        observer.next(randomTest);
      }
      observer.complete();
    });
  }
}
