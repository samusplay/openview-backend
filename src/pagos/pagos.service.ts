import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { OrdenesCompraService } from '../ordenes-compra/ordenes-compra.service';
import { CreatePagoDto } from './dto/create-pago.dto';
import { EstadoPago, Pago } from './entities/pago.entity';

@Injectable()
export class PagosService {

  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
    private readonly ordenesService: OrdenesCompraService,
  ) {}

  async procesarPago(dto: CreatePagoDto): Promise<{ pago: Pago; clave_activacion?: string }> {

    const orden = await this.ordenesService.findById(dto.orden_id);

    // 1. Crear pago en Pendiente SIN transacción
    const pagoRepo = this.dataSource.getRepository(Pago);

    const pago = pagoRepo.create({
      ordenId:           dto.orden_id,
      montoPagado:       dto.monto,
      metodo:            dto.metodo,
      referenciaExterna: dto.referencia_externa ?? null,
      estado:            EstadoPago.PENDIENTE,
    });
    await pagoRepo.save(pago);

    try {
      // 2. Actualizar a Completado — operación separada
      await pagoRepo.update(pago.id, { estado: EstadoPago.COMPLETADO });

      // 3. Convertir trial activo a Convertido
      await this.dataSource.query(
        `UPDATE trials SET estado = 'Convertido'
         WHERE prospecto_id = ? AND estado = 'Activo'`,
        [orden.prospectoId],
      );

      // 4. Obtener plan del trial
      const trialResult = await this.dataSource.query(
        `SELECT version_plan FROM trials
         WHERE prospecto_id = ?
         ORDER BY created_at DESC LIMIT 1`,
        [orden.prospectoId],
      );
      const plan = trialResult[0]?.version_plan ?? 'Basic';

      // 5. Generar clave de activación
      const claveResult = await this.dataSource.query(
        `SELECT CONCAT('LIC-', YEAR(NOW()), '-', UPPER(LEFT(UUID(), 8))) AS clave`
      );
      const claveActivacion = claveResult[0].clave;

      const maxUsuarios = plan === 'Professional' ? 100 : plan === 'Enterprise' ? 500 : 25;

      // 6. Crear licencia
      await this.dataSource.query(
        `INSERT INTO licencias 
          (id, orden_id, prospecto_id, clave_activacion, plan, max_usuarios, fecha_inicio, fecha_expiracion, estado)
         VALUES (UUID(), ?, ?, ?, ?, ?, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 1 YEAR), 'Activa')`,
        [dto.orden_id, orden.prospectoId, claveActivacion, plan, maxUsuarios],
      );

      // 7. Marcar orden como Completada
      await this.ordenesService.marcarCompletada(dto.orden_id);

      // 8. Retornar resultado con clave
      pago.estado = EstadoPago.COMPLETADO;
      return { pago, clave_activacion: claveActivacion };

    } catch (error: unknown) {
      // Si algo falla marcar pago como Fallido
      await pagoRepo.update(pago.id, { estado: EstadoPago.FALLIDO });
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      throw new InternalServerErrorException(`Error procesando pago: ${msg}`);
    }
  }
}