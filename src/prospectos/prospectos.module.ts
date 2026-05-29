import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Prospecto } from './entities/prospecto.entity';
import { ProspectoRepository } from './prospecto.repository';
import { ProspectosController } from './prospectos.controller';
import { ProspectosService } from './prospectos.service';

@Module({
  imports: [TypeOrmModule.forFeature([Prospecto])],
  controllers: [ProspectosController],
  providers: [ProspectosService, ProspectoRepository],
  exports: [TypeOrmModule,ProspectoRepository],
})
export class ProspectosModule { }
