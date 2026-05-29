import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventoTracking } from './entities/evento-tracking.entity';
import { EventoTrackingRepository } from './evento-tracking.repository';
import { EventosTrackingController } from './eventos-tracking.controller';
import { EventosTrackingService } from './eventos-tracking.service';

@Module({
  imports: [TypeOrmModule.forFeature([EventoTracking])],
  controllers: [EventosTrackingController],
  providers: [EventosTrackingService, EventoTrackingRepository],
  exports: [TypeOrmModule, EventosTrackingService],
})
export class EventosTrackingModule { }
