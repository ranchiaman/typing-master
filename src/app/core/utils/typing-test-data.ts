import { TypingTest } from '../models';

export const TYPING_TESTS: TypingTest[] = [
  // 30 second tests
  {
    id: 'test-30s-words-1',
    duration: 30,
    type: 'words',
    content: 'the quick brown fox jumps over the lazy dog and runs through the forest with great speed'
  },
  {
    id: 'test-30s-words-2',
    duration: 30,
    type: 'words',
    content: 'programming is an art and science that requires patience dedication and practice'
  },
  {
    id: 'test-30s-quotes-1',
    duration: 30,
    type: 'quotes',
    content: 'Do or do not. There is no try. - Yoda'
  },
  {
    id: 'test-30s-paragraphs-1',
    duration: 30,
    type: 'paragraphs',
    content: 'Typing is a fundamental skill in the digital age. Whether you are writing emails, coding, or creating documents, the ability to type efficiently can save you significant time and energy throughout your day.'
  },

  // 60 second tests
  {
    id: 'test-60s-words-1',
    duration: 60,
    type: 'words',
    content: 'the quick brown fox jumps over the lazy dog and runs through the forest with great speed and agility every single day without any hesitation or doubt in mind'
  },
  {
    id: 'test-60s-words-2',
    duration: 60,
    type: 'words',
    content: 'learning to type faster requires consistent practice patience and dedication to improving your skills over time'
  },
  {
    id: 'test-60s-quotes-1',
    duration: 60,
    type: 'quotes',
    content: 'Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill'
  },
  {
    id: 'test-60s-paragraphs-1',
    duration: 60,
    type: 'paragraphs',
    content: 'Typing proficiency is an essential skill for modern professionals. In today\'s digital world where most communication happens through written text, being able to type quickly and accurately can give you a significant competitive advantage. Whether you\'re working in an office, studying at university, or freelancing from home, improving your typing speed can increase your productivity and efficiency.'
  },

  // 180 second tests
  {
    id: 'test-180s-words-1',
    duration: 180,
    type: 'words',
    content: 'the quick brown fox jumps over the lazy dog and runs through the forest with great speed agility every single day without any hesitation or doubt in mind learning typing is an essential skill'
  },
  {
    id: 'test-180s-quotes-1',
    duration: 180,
    type: 'quotes',
    content: 'The only way to do great work is to love what you do. If you haven\'t found it yet, keep looking. - Steve Jobs'
  },
  {
    id: 'test-180s-paragraphs-1',
    duration: 180,
    type: 'paragraphs',
    content: 'typing is one of the most valuable skills you can develop in the modern world where digital communication dominates our professional and personal interactions. The ability to type quickly and accurately not only saves time but also allows you to express your thoughts more fluently without the interruption of slower manual input. Research has shown that people who type faster tend to be more productive and efficient in their work. Furthermore improving your typing skills can reduce fatigue and strain on your fingers and wrists. With consistent practice and the right techniques anyone can significantly improve their typing speed and become a proficient typist.'
  },

  // 300 second tests
  {
    id: 'test-300s-words-1',
    duration: 300,
    type: 'words',
    content: 'the quick brown fox jumps over the lazy dog repeatedly throughout the day demonstrating incredible agility and speed while the dog sleeps peacefully in the warm afternoon sun'
  },
  {
    id: 'test-300s-paragraphs-1',
    duration: 300,
    type: 'paragraphs',
    content: 'In the realm of digital literacy and technological proficiency, typing stands as a cornerstone skill that bridges the gap between thought and digital expression. Whether you are a student taking notes in class, a professional composing emails and reports, or a creative writer crafting stories and poetry, the speed and accuracy of your typing directly impacts your ability to communicate effectivel and productively. The modern workplace values individuals who can quickly and accurately translate their ideas into written form. Beyond mere speed, typing proficiency includes maintaining proper posture, using correct finger positioning, and developing muscle memory for common key patterns. These technical aspects, when combined with consistent practice and focused training, can dramatically improve both speed and accuracy. Personal improvement in typing skills often leads to increased confidence in written communication and a noticeable reduction in errors and typos. Many successful professionals attribute a portion of their productivity to their ability to type quickly without conscious thought, allowing them to focus entirely on the content and ideas they are expressing.'
  }
];

// Helper function to generate random test
export function generateRandomTest(duration: number, type: 'words' | 'quotes' | 'paragraphs'): TypingTest {
  const filteredTests = TYPING_TESTS.filter(t => t.duration === duration && t.type === type);
  if (filteredTests.length > 0) {
    return filteredTests[Math.floor(Math.random() * filteredTests.length)];
  }
  return TYPING_TESTS[0];
}
