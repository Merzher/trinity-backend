import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  status(): { module: string; ready: boolean } {
    return { module: 'health', ready: true };
  }
}
