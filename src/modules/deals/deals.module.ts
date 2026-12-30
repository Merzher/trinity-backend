import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DealsController } from './deals.controller';
import { DealsService } from './deals.service';
import { Deal } from './entities/deal.entity';
import { DealParticipant } from './entities/deal-participant.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Deal, DealParticipant])],
  controllers: [DealsController],
  providers: [DealsService],
  exports: [DealsService, TypeOrmModule],
})
export class DealsModule {}
