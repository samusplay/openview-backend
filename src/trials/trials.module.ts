import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Trial } from './entities/trial.entity';
import { TrialRepository } from './trial.repository';
import { TrialsController } from './trials.controller';
import { TrialsService } from './trials.service';

@Module({
  imports: [TypeOrmModule.forFeature([Trial])],
  controllers: [TrialsController],
  providers: [TrialsService, TrialRepository],
})
export class TrialsModule { }
