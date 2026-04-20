import { Injectable } from '@nestjs/common';
import { UserProgress } from '@prisma/client';
import { PrismaService } from '../common/prisma.service';
import { CreateProgressDto } from './dto/create-progress.dto';

@Injectable()
export class ProgressService {
  public constructor(private readonly prisma: PrismaService) {}

  public async createProgress(payload: CreateProgressDto): Promise<UserProgress> {
    return this.prisma.userProgress.create({ data: payload });
  }

  public async listProgress(): Promise<UserProgress[]> {
    return this.prisma.userProgress.findMany({ orderBy: { id: 'asc' } });
  }
}
