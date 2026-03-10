import { Lesson } from '../models';

export const LESSONS: Lesson[] = [
  {
    id: 'beginner-1',
    title: 'Home Row Keys',
    description: 'Learn the home row keys: A, S, D, F, J, K, L, ;',
    level: 'beginner',
    order: 1,
    content: 'asdfjkl;asdfjkl;asdfjkl;asdfjkl;asdfjkl;asdfjkl;asdfjkl;asdfjkl;asdfjkl;asdfjkl;',
    instructions: 'Place your fingers on the home row keys. Practice typing the sequence without looking at the keyboard.',
    isUnlocked: true,
    isCompleted: false
  },
  {
    id: 'beginner-2',
    title: 'Home Row - Typing Words',
    description: 'Type common words using home row keys',
    level: 'beginner',
    order: 2,
    content: 'ask sad lad fall shad flask jask fadal salad flasks',
    instructions: 'Type the words using only home row keys. Focus on accuracy over speed.',
    isUnlocked: false,
    isCompleted: false
  },
  {
    id: 'beginner-3',
    title: 'Left Hand Keys',
    description: 'Learn the left hand keys: Q, W, E, R, T',
    level: 'beginner',
    order: 3,
    content: 'qwertqwertqwertqwertqwertqwertqwertqwertqwert',
    instructions: 'Practice typing the left hand keys. Keep your right hand on home row.',
    isUnlocked: false,
    isCompleted: false
  },
  {
    id: 'beginner-4',
    title: 'Right Hand Keys',
    description: 'Learn the right hand keys: Y, U, I, O, P',
    level: 'beginner',
    order: 4,
    content: 'yuiopyuiopyuiopyuiopyuiopyuiopyuiopyuiopyuiop',
    instructions: 'Practice typing the right hand keys. Keep your left hand on home row.',
    isUnlocked: false,
    isCompleted: false
  },
  {
    id: 'intermediate-1',
    title: 'Top Row Keys',
    description: 'Learn numbers and symbols on the top row',
    level: 'intermediate',
    order: 5,
    content: '1234567890!@#$%^&*()',
    instructions: 'Practice typing numbers and symbols. Use shift key for symbols.',
    isUnlocked: false,
    isCompleted: false
  },
  {
    id: 'intermediate-2',
    title: 'Bottom Row Keys',
    description: 'Learn the bottom row keys: Z, X, C, V, B, N, M',
    level: 'intermediate',
    order: 6,
    content: 'zxcvbnmzxcvbnmzxcvbnmzxcvbnmzxcvbnm',
    instructions: 'Practice the bottom row keys. These keys require reaching from home position.',
    isUnlocked: false,
    isCompleted: false
  },
  {
    id: 'intermediate-3',
    title: 'Capital Letters',
    description: 'Practice typing with the Shift key',
    level: 'intermediate',
    order: 7,
    content: 'Apple Banana Cherry Dragon Elephant Forest Garden Hello',
    instructions: 'Type the capitalized words using the Shift key correctly.',
    isUnlocked: false,
    isCompleted: false
  },
  {
    id: 'advanced-1',
    title: 'Numbers and Operations',
    description: 'Practice typing numbers and mathematical symbols',
    level: 'advanced',
    order: 8,
    content: '123+456=579 789-123=666 45*2=90 100/10=10',
    instructions: 'Type mathematical expressions with accuracy.',
    isUnlocked: false,
    isCompleted: false
  },
  {
    id: 'advanced-2',
    title: 'Punctuation and Symbols',
    description: 'Practice common punctuation marks',
    level: 'advanced',
    order: 9,
    content: 'Hello, world! How are you? I\'m doing great. What\'s next?',
    instructions: 'Type sentences with proper punctuation and special characters.',
    isUnlocked: false,
    isCompleted: false
  },
  {
    id: 'advanced-3',
    title: 'Paragraph Typing',
    description: 'Type a complete paragraph with mixed case and punctuation',
    level: 'advanced',
    order: 10,
    content: 'The quick brown fox jumps over the lazy dog. This is a classic pangram that contains every letter of the English alphabet. It is often used for testing typing speed and accuracy. With consistent practice, you can significantly improve your typing skills.',
    instructions: 'Type the entire paragraph carefully, maintaining good speed and accuracy.',
    isUnlocked: false,
    isCompleted: false
  }
];
