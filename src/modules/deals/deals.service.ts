import { Injectable } from '@nestjs/common';

@Injectable()
export class DealsService {
  status(): { module: string; ready: boolean } {
    return { module: 'deals', ready: true };
  }
}
