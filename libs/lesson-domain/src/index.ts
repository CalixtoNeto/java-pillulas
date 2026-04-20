import { Lesson } from '@java-pillulas/shared-models';

/**
 * Intenção: localizar uma lição por id mantendo erro explícito para observabilidade.
 * Exemplo: `findLessonById(lessons, 2)`.
 */
export function findLessonById(lessons: Lesson[], id: number): Lesson {
  const lesson: Lesson | undefined = lessons.find((item: Lesson) => item.id === id);
  if (lesson) {
    return lesson;
  }
  throw new Error(`Invalid lesson id: ${id}. Expected shape: positive integer from lesson catalog.`);
}
