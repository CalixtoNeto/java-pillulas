import { calculateCompletion } from './index';
import { UserProgress } from '@java-pillulas/shared-models';

describe('calculateCompletion', () => {
  it('calculates completed ratio', () => {
    const rows: UserProgress[] = [
      { id: 1, lessonId: 1, score: 10, attempts: 1, completed: true },
      { id: 2, lessonId: 2, score: 20, attempts: 2, completed: false },
    ];
    expect(calculateCompletion(rows, 4)).toBe(25);
  });

  it('throws for invalid lesson total', () => {
    expect(() => calculateCompletion([], 0)).toThrow('Invalid total lessons: 0');
  });
});
