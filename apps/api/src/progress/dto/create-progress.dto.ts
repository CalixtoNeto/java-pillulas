import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, Min } from 'class-validator';

export class CreateProgressDto {
  @ApiProperty()
  @IsInt()
  @Min(1)
  lessonId!: number;

  @ApiProperty()
  @IsInt()
  @Min(0)
  score!: number;

  @ApiProperty()
  @IsInt()
  @Min(1)
  attempts!: number;

  @ApiProperty()
  @IsBoolean()
  completed!: boolean;
}
