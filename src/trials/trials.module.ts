import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlertasVentasModule } from '../alertas-ventas/alertas-ventas.module';
import { ProspectosModule } from '../prospectos/prospectos.module';
import { VendedoresModule } from '../vendedores/vendedores.module';
import { Trial } from './entities/trial.entity';
import { TrialRepository } from './trial.repository';
import { TrialsCronService } from './trials-cron.service';
import { TrialsController } from './trials.controller';
import { TrialsService } from './trials.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Trial]),
    AlertasVentasModule,
    VendedoresModule,
    ProspectosModule,
  ],
  controllers: [TrialsController],
  providers: [TrialsService, TrialRepository, TrialsCronService],
  exports: [TrialRepository],
})
export class TrialsModule {}