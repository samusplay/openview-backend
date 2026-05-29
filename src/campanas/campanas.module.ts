import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CampanasController } from './campanas.controller';
import { CampanasService } from './campanas.service';
import { Campana } from './entities/campana.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Campana])],
  controllers: [CampanasController],
  providers: [CampanasService],
  exports: [TypeOrmModule]
})
export class CampanasModule {}
