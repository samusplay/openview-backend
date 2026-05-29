import { Logger, Module, OnModuleInit } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { APP_PIPE } from '@nestjs/core';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { ZodValidationPipe } from 'nestjs-zod';
import { AlertasVentasModule } from './alertas-ventas/alertas-ventas.module';
import { getDatabaseConfig } from './config/database.config';
import { EmpresasModule } from './empresas/empresas.module';
import { EventosTrackingModule } from './eventos-tracking/eventos-tracking.module';
import { LeadsScoringModule } from './leads-scoring/leads-scoring.module';
import { ProspectosModule } from './prospectos/prospectos.module';
import { TrialsModule } from './trials/trials.module';
import { VendedoresModule } from './vendedores/vendedores.module';
import { CampanasModule } from './campanas/campanas.module';
import { InteraccionesCrmModule } from './interacciones-crm/interacciones-crm.module';
import { OrdenesCompraModule } from './ordenes-compra/ordenes-compra.module';
import { PagosModule } from './pagos/pagos.module';
import { LicenciasModule } from './licencias/licencias.module';

@Module({
  providers: [
    {
      //para qye zod valide todos los endpoints
      provide: APP_PIPE,
      useClass: ZodValidationPipe
    }

  ],
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => getDatabaseConfig(configService)
    }),
     EventEmitterModule.forRoot(),
     ScheduleModule.forRoot(),
    //Regitra la carpetas
    EmpresasModule,
    ProspectosModule,
    TrialsModule,
    EventosTrackingModule,
    LeadsScoringModule,
    VendedoresModule,
    AlertasVentasModule,
    CampanasModule,
    InteraccionesCrmModule,
    OrdenesCompraModule,
    PagosModule,
    LicenciasModule,
  ],

})
export class AppModule implements OnModuleInit {
  private readonly logger = new Logger('Database');

  onModuleInit() {
    this.logger.log(
      '\x1b[36m🐬 Base de datos MySQL conectada exitosamente\x1b[0m',
    );
  }

}
