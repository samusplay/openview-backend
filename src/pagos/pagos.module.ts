import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdenesCompraModule } from '../ordenes-compra/ordenes-compra.module';
import { Pago } from './entities/pago.entity';
import { PagosController } from './pagos.controller';
import { PagosService } from './pagos.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Pago]),
    OrdenesCompraModule // Importamos el módulo para tener acceso a su lógica/repo
  ],
  controllers: [PagosController],
  providers: [PagosService],
  exports: [TypeOrmModule]
})
export class PagosModule {}