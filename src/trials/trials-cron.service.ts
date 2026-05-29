import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { AlertasVentasRepository } from '../alertas-ventas/alertas-ventas.repository';
import { EstadoAlerta, TipoAlerta } from '../alertas-ventas/entities/alerta-venta.entity';

import { ProspectoRepository } from '@/prospectos/prospecto.repository';
import { VendedoresRepository } from '../vendedores/vendedores.repository';
import { TrialRepository } from './trial.repository';


@Injectable()
export class TrialsCronService {
  private readonly logger = new Logger(TrialsCronService.name);
  private readonly DIAS_AVISO = 5;

  constructor(
    private readonly trialsRepository: TrialRepository,
    private readonly alertasRepository: AlertasVentasRepository,
    private readonly vendedoresRepository: VendedoresRepository,
    private readonly prospectosRepository: ProspectoRepository,
  ) {}

  /**
   * Corre todos los días a las 8:00 AM y genera alertas
   * para trials que vencen en los próximos 5 días.
   */
  @Cron(CronExpression.EVERY_DAY_AT_8AM)
  async checkVencimientos(): Promise<{ creadas: number; omitidas: number }> {
    this.logger.log('⏰ Ejecutando verificación de trials por vencer...');

    const trials = await this.trialsRepository.findActivosPorVencer(this.DIAS_AVISO);

    if (trials.length === 0) {
      this.logger.log('No hay trials por vencer en los próximos 5 días');
      return { creadas: 0, omitidas: 0 };
    }

    let creadas = 0;
    let omitidas = 0;

    for (const trial of trials) {
      // 1. Calcular días restantes
      const hoy = new Date();
      const vencimiento = new Date(trial.fechaVencimiento);
      const diasRestantes = Math.ceil(
        (vencimiento.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24),
      );

      // 2. Verificar que no haya alerta de vencimiento pendiente para este prospecto
      const alertaExistente = await this.alertasRepository.findPendienteTrialPorProspecto(
        trial.prospectoId,
      );
      if (alertaExistente) {
        this.logger.log(
          `Prospecto ${trial.prospectoId} ya tiene alerta de trial pendiente — se omite`,
        );
        omitidas++;
        continue;
      }

      // 3. Obtener prospecto con su empresa para conocer la región
      const prospecto = await this.prospectosRepository.findByIdConEmpresa(
        trial.prospectoId,
      );
      if (!prospecto || !prospecto.empresa) {
        this.logger.warn(
          `Prospecto ${trial.prospectoId} sin empresa — se omite`,
        );
        omitidas++;
        continue;
      }

      // 4. Buscar vendedor por región
      const vendedor = await this.vendedoresRepository.findByRegion(
        prospecto.empresa.pais,
      );
      if (!vendedor) {
        this.logger.warn(
          `No hay vendedor para región ${prospecto.empresa.pais} — se omite`,
        );
        omitidas++;
        continue;
      }

      // 5. Crear la alerta
      await this.alertasRepository.crear({
        prospectoId: trial.prospectoId,
        vendedorId: vendedor.id,
        tipo: TipoAlerta.TRIAL_VENCIMIENTO,
        diasRestantes,
        estado: EstadoAlerta.PENDIENTE,
      });

      this.logger.log(
        `✅ Alerta de trial creada para ${prospecto.nombre} → ${vendedor.nombre} (${diasRestantes} días restantes)`,
      );
      creadas++;
    }

    this.logger.log(
      `⏰ Verificación finalizada: ${creadas} alertas creadas, ${omitidas} omitidas`,
    );

    return { creadas, omitidas };
  }
}