import { Controller, Get } from '@nestjs/common';
import { DealsService } from './deals.service';

@Controller('deals')
export class DealsController {
  constructor(private readonly dealsService: DealsService) {}

  @Get('status')
  status(): { module: string; ready: boolean } {
    return this.dealsService.status();
  }
}
