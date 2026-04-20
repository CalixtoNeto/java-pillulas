import { ApiProperty } from '@nestjs/swagger';

export class DashboardResponseDto {
  @ApiProperty({ type: [String] })
  trails!: string[];

  @ApiProperty()
  progress!: number;

  @ApiProperty()
  xp!: number;

  @ApiProperty({ type: [String] })
  badges!: string[];

  @ApiProperty()
  streak!: number;
}
