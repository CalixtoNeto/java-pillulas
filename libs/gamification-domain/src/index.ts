import { UserProgress } from '@java-pillulas/shared-models';

/**
 * Intenção: derivar XP total com base em pontuação para unificar regra de gamificação.
 * Exemplo: `calculateXp([{ score: 80, ... }])`.
 */
export function calculateXp(progressList: UserProgress[]): number {
  return progressList.reduce((acc: number, item: UserProgress) => acc + item.score, 0);
}
