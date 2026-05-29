import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { AlertasVentasService } from './alertas-ventas.service';

@Injectable()
export class AlertasScheduler {
  constructor(private readonly service: AlertasVentasService) {}

  // Todos los dias a las 8:00 AM
  @Cron('0 8 * * *')
  async handleVencimientos() {
    console.log('[Cron] Verificando trials por vencer...');
    const result = await this.service.verificarVencimientos();
    console.log(`[Cron] Alertas creadas: ${result.alertas_creadas}`);
  }
}
