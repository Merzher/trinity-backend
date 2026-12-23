import { Injectable } from '@nestjs/common';

@Injectable()
export class MilestonesService {
  status(): { module: string; ready: boolean } {
    return { module: 'milestones', ready: true };
  }
}
