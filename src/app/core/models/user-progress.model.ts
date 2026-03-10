import { LessonProgress } from './lesson.model';
import { TestResult } from './typing-test.model';

export interface UserProgress {
  userId: string;
  createdDate: Date;
  lastUpdatedDate: Date;
  lessonsProgress: LessonProgress[];
  testResults: TestResult[];
  currentWpm: number;
  bestWpm: number;
  overallAccuracy: number;
  lessonsCompleted: number;
  practiceStreak: number;
  lastPracticeDate: Date;
}
