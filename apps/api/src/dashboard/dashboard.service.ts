import { Injectable } from '@nestjs/common';
import { DashboardSummary } from '@java-pillulas/shared-models';
import { calculateXp } from '@java-pillulas/gamification-domain';
import { calculateCompletion } from '@java-pillulas/progress-domain';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class DashboardService {
  public constructor(private readonly prisma: PrismaService) {}

  public async getDashboard(): Promise<DashboardSummary> {
    const [progress, badges] = await Promise.all([
      this.prisma.userProgress.findMany(),
      this.prisma.badge.findMany(),
    ]);
    return {
      trails: ['Fundamentos', 'Performance', 'Concorrência', 'Exceptions'],
      progress: calculateCompletion(progress, 30),
      xp: calculateXp(progress),
      badges,
      streak: this.computeStreak(progress.map((item) => item.completed)),
    };
  }

  private computeStreak(completedFlags: boolean[]): number {
    return completedFlags.reduce((acc: number, flag: boolean) => (flag ? acc + 1 : 0), 0);
  }
}
