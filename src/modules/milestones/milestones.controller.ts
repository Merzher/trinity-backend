import { Controller, Get } from '@nestjs/common';
import { MilestonesService } from './milestones.service';

@Controller('milestones')
export class MilestonesController {
  constructor(private readonly milestonesService: MilestonesService) {}

  @Get('status')
  status(): { module: string; ready: boolean } {
    return this.milestonesService.status();
  }
}
