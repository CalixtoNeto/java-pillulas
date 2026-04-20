import { Injectable, NotFoundException } from '@nestjs/common';
import { Lesson } from '@prisma/client';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class LessonsService {
  public constructor(private readonly prisma: PrismaService) {}

  public async getAllLessons(): Promise<Lesson[]> {
    return this.prisma.lesson.findMany({ orderBy: { id: 'asc' } });
  }

  public async getLessonById(id: number): Promise<Lesson> {
    const lesson: Lesson | null = await this.prisma.lesson.findUnique({ where: { id } });
    if (lesson) return lesson;
    throw new NotFoundException(`Invalid lesson id: ${id}. Expected shape: existing numeric lesson identifier.`);
  }
}
