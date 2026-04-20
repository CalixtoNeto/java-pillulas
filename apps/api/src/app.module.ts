import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import { PrismaService } from './common/prisma.service';
import { JsonLoggerService } from './common/json-logger.service';
import { LessonsModule } from './lessons/lessons.module';
import { ProgressModule } from './progress/progress.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: 'dev-secret',
      signOptions: { expiresIn: '1d' },
    }),
    LessonsModule,
    ProgressModule,
    DashboardModule,
    AuthModule,
  ],
  providers: [PrismaService, JsonLoggerService],
})
export class AppModule {}
