import { Body, Controller, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiTags } from '@nestjs/swagger';
import { UserProgress } from '@prisma/client';
import { CreateProgressDto } from './dto/create-progress.dto';
import { ProgressService } from './progress.service';

@ApiTags('progress')
@Controller('progress')
export class ProgressController {
  public constructor(private readonly progressService: ProgressService) {}

  @Post()
  @ApiCreatedResponse()
  public async createProgress(@Body() payload: CreateProgressDto): Promise<UserProgress> {
    return this.progressService.createProgress(payload);
  }
}
