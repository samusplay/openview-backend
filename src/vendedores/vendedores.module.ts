import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vendedor } from './entities/vendedor.entity';
import { VendedoresController } from './vendedores.controller';
import { VendedoresRepository } from './vendedores.repository';
import { VendedoresService } from './vendedores.service';

@Module({
  imports: [TypeOrmModule.forFeature([Vendedor])],
  controllers: [VendedoresController],
  providers: [VendedoresService, VendedoresRepository],
   exports: [VendedoresRepository],
})
export class VendedoresModule {}
