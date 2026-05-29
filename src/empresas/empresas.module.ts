import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmpresasRepository } from './empresa.repository';
import { EmpresasController } from './empresas.controller';
import { EmpresasService } from './empresas.service';
import { Empresa } from './entities/empresa.entity';

@Module({
  imports:[
    TypeOrmModule.forFeature([Empresa])

  ],
  controllers: [EmpresasController],
  providers: [EmpresasService,EmpresasRepository],
})
export class EmpresasModule {}
