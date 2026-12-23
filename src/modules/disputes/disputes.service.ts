import { Injectable } from '@nestjs/common';

@Injectable()
export class DisputesService {
  status(): { module: string; ready: boolean } {
    return { module: 'disputes', ready: true };
  }
}
