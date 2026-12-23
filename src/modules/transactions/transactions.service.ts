import { Injectable } from '@nestjs/common';

@Injectable()
export class TransactionsService {
  status(): { module: string; ready: boolean } {
    return { module: 'transactions', ready: true };
  }
}
