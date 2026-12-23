import { Controller, Get } from '@nestjs/common';
import { TransactionsService } from './transactions.service';

@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Get('status')
  status(): { module: string; ready: boolean } {
    return this.transactionsService.status();
  }
}
