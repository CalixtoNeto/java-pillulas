import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { LessonResponseDto } from './dto/lesson-response.dto';
import { LessonsService } from './lessons.service';

@ApiTags('lessons')
@Controller('lessons')
export class LessonsController {
  public constructor(private readonly lessonsService: LessonsService) {}

  @Get()
  @ApiOkResponse({ type: LessonResponseDto, isArray: true })
  public async getLessons(): Promise<LessonResponseDto[]> {
    return this.lessonsService.getAllLessons();
  }

  @Get(':id')
  @ApiOkResponse({ type: LessonResponseDto })
  public async getLessonById(@Param('id', ParseIntPipe) id: number): Promise<LessonResponseDto> {
    return this.lessonsService.getLessonById(id);
  }
}
