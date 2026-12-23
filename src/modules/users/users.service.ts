import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  status(): { module: string; ready: boolean } {
    return { module: 'users', ready: true };
  }
}
