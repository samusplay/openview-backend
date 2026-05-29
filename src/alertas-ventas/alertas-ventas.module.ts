import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProspectosModule } from '../prospectos/prospectos.module';
import { VendedoresModule } from '../vendedores/vendedores.module';
import { AlertasVentasController } from './alertas-ventas.controller';
import { AlertasVentasRepository } from './alertas-ventas.repository';
import { AlertasVentasService } from './alertas-ventas.service';
import { AlertasObserver } from './alertas.observer';
import { AlertaVenta } from './entities/alerta-venta.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([AlertaVenta]),
    VendedoresModule,
    ProspectosModule,
  ],
  controllers: [AlertasVentasController],
  providers: [
    AlertasVentasService,
    AlertasVentasRepository,
    AlertasObserver,
  ],
  exports: [AlertasVentasRepository],
})
export class AlertasVentasModule {}