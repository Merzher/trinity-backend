import { Injectable } from '@nestjs/common';

@Injectable()
export class AiService {
  status(): { module: string; ready: boolean } {
    return { module: 'ai', ready: true };
  }
}
