import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlertaVenta } from './entities/alerta-venta.entity';
import { AlertasVentasRepository } from './alertas-ventas.repository';
import { AlertasVentasService } from './alertas-ventas.service';
import { AlertasVentasController } from './alertas-ventas.controller';

@Module({
  imports: [TypeOrmModule.forFeature([AlertaVenta])],
  controllers: [AlertasVentasController],
  providers: [AlertasVentasService, AlertasVentasRepository],
  exports: [AlertasVentasService],
})
export class AlertasVentasModule {}
