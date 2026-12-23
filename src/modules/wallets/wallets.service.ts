import { Injectable } from '@nestjs/common';

@Injectable()
export class WalletsService {
  status(): { module: string; ready: boolean } {
    return { module: 'wallets', ready: true };
  }
}
