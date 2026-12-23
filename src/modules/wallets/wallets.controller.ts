import { Controller, Get } from '@nestjs/common';
import { WalletsService } from './wallets.service';

@Controller('wallets')
export class WalletsController {
  constructor(private readonly walletsService: WalletsService) {}

  @Get('status')
  status(): { module: string; ready: boolean } {
    return this.walletsService.status();
  }
}
