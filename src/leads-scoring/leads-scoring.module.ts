import { EventoTracking } from '@/eventos-tracking/entities/evento-tracking.entity';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LeadScoring } from './entities/lead-scoring.entity';
import { LeadsScoringController } from './leads-scoring.controller';
import { LeadsScoringRepository } from './leads-scoring.repository';
import { LeadsScoringService } from './leads-scoring.service';
import { ScoringObserver } from './scoring.observer';

@Module({
   imports: [TypeOrmModule.forFeature([LeadScoring, EventoTracking])],
  controllers: [LeadsScoringController],
  providers: [LeadsScoringService, LeadsScoringRepository, ScoringObserver],
  exports: [LeadsScoringRepository],
})
export class LeadsScoringModule {}
