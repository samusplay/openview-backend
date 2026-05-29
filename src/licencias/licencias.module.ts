import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdenesCompraModule } from '../ordenes-compra/ordenes-compra.module';
import { Licencia } from './entities/licencia.entity';
import { LicenciasController } from './licencias.controller';
import { LicenciasService } from './licencias.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Licencia]),
    OrdenesCompraModule
  ],
  controllers: [LicenciasController],
  providers: [LicenciasService],
  exports: [TypeOrmModule]
})
export class LicenciasModule {}