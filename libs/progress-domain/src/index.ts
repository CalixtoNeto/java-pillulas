import { UserProgress } from '@java-pillulas/shared-models';

/**
 * Intenção: calcular porcentagem concluída para painel de acompanhamento.
 * Exemplo: `calculateCompletion([{ completed: true, ... }], 30)`.
 */
export function calculateCompletion(progressList: UserProgress[], totalLessons: number): number {
  if (totalLessons <= 0) {
    throw new Error(`Invalid total lessons: ${totalLessons}. Expected shape: integer > 0.`);
  }
  const completedCount: number = progressList.filter((item: UserProgress) => item.completed).length;
  return Math.round((completedCount / totalLessons) * 100);
}
