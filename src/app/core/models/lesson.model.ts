export interface Lesson {
  id: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  order: number;
  content: string;
  instructions: string;
  isUnlocked: boolean;
  isCompleted: boolean;
}

export interface LessonProgress {
  lessonId: string;
  completed: boolean;
  accuracy: number;
  wpm: number;
  lastAttemptDate: Date;
  attempts: number;
}
