import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdenCompra } from './entities/orden-compra.entity';
import { OrdenesCompraController } from './ordenes-compra.controller';
import { OrdenesCompraService } from './ordenes-compra.service';

@Module({
  imports: [TypeOrmModule.forFeature([OrdenCompra])],
  controllers: [OrdenesCompraController],
  providers: [OrdenesCompraService],
  exports: [TypeOrmModule, OrdenesCompraService],
})
export class OrdenesCompraModule { }
