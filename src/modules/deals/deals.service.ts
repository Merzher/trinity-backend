import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Deal } from './entities/deal.entity';
import { DealParticipant } from './entities/deal-participant.entity';

@Injectable()
export class DealsService {
  constructor(
    @InjectRepository(Deal)
    private readonly dealsRepository: Repository<Deal>,
    @InjectRepository(DealParticipant)
    private readonly participantsRepository: Repository<DealParticipant>,
  ) {}

  status(): { module: string; ready: boolean } {
    return { module: 'deals', ready: true };
  }
}
