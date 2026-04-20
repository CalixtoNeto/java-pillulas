import { findLessonById } from './index';
import { Lesson } from '@java-pillulas/shared-models';

describe('findLessonById', () => {
  it('returns lesson when id exists', () => {
    const lessons: Lesson[] = [
      { id: 1, title: 'A', category: 'Fundamentos', level: 'Iniciante', explanation: '', codeSnippet: '', correctAnswer: '' },
    ];
    expect(findLessonById(lessons, 1).title).toBe('A');
  });

  it('throws when id is missing', () => {
    expect(() => findLessonById([], 9)).toThrow('Invalid lesson id: 9');
  });
});
