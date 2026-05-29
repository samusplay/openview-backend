import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InteraccionCrm } from './entities/interaccion-crm.entity';
import { InteraccionesCrmController } from './interacciones-crm.controller';
import { InteraccionesCrmService } from './interacciones-crm.service';

@Module({
  imports: [TypeOrmModule.forFeature([InteraccionCrm])],
  controllers: [InteraccionesCrmController],
  providers: [InteraccionesCrmService],
  exports: [TypeOrmModule]
})
export class InteraccionesCrmModule {}
