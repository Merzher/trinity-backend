import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service';

@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get('status')
  status(): { module: string; ready: boolean } {
    return this.healthService.status();
  }
}
