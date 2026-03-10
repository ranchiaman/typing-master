export interface TypingTest {
  id: string;
  duration: number; // in seconds
  content: string;
  type: 'words' | 'quotes' | 'paragraphs';
}

export interface TestResult {
  id: string;
  testId: string;
  duration: number;
  wpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  totalCharsTyped: number;
  totalCharsExpected: number;
  errors: number;
  date: Date;
  timeTaken: number; // in seconds
}
