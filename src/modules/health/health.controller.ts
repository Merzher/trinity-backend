import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { HealthService } from './health.service';

@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get('status')
  status(): { module: string; ready: boolean } {
    return this.healthService.status();
  }

  @Get('liveness')
  liveness(): { status: 'ok'; timestamp: string } {
    return this.healthService.liveness();
  }

  @Get('readiness')
  async readiness() {
    const report = await this.healthService.readiness();

    if (report.status !== 'ok') {
      throw new ServiceUnavailableException(report);
    }

    return report;
  }
}
