import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { DashboardSummary } from '@java-pillulas/shared-models';
import { DashboardService } from './dashboard.service';

@ApiTags('dashboard')
@Controller('dashboard')
export class DashboardController {
  public constructor(private readonly dashboardService: DashboardService) {}

  @Get()
  @ApiOkResponse()
  public async getDashboard(): Promise<DashboardSummary> {
    return this.dashboardService.getDashboard();
  }
}
