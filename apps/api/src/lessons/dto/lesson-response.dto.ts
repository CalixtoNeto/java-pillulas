import { ApiProperty } from '@nestjs/swagger';

export class LessonResponseDto {
  @ApiProperty()
  id!: number;
  @ApiProperty()
  title!: string;
  @ApiProperty()
  category!: string;
  @ApiProperty()
  level!: string;
  @ApiProperty()
  explanation!: string;
  @ApiProperty()
  codeSnippet!: string;
  @ApiProperty()
  correctAnswer!: string;
}
