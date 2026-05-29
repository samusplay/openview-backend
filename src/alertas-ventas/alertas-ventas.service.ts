import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { AlertasVentasRepository } from './alertas-ventas.repository';
import { UpdateAlertaDto } from './dto/update-alerta.dto';
import { VerificarVencimientosDto } from './dto/verificar-vencimientos.dto';

@Injectable()
export class AlertasVentasService {
  constructor(
    private readonly alertasRepo: AlertasVentasRepository,
    @InjectDataSource() private readonly dataSource: DataSource,
  ) {}

  async findAll(vendedorId?: string) {
    return this.alertasRepo.findAll(vendedorId);
  }

  async findById(id: string) {
    const alerta = await this.alertasRepo.findById(id);
    if (!alerta) throw new NotFoundException(`Alerta ${id} no encontrada`);
    return alerta;
  }

  async updateEstado(id: string, dto: UpdateAlertaDto) {
    await this.findById(id);
    return this.alertasRepo.updateEstado(id, dto.estado);
  }

  async verificarVencimientos(dto?: VerificarVencimientosDto) {
    // Parametro seguro: la region ya viene validada por @IsIn en el DTO,
    // pero la pasamos como parametro de la query para evitar inyeccion.
    const trials = await this.dataSource.query(
      `
      SELECT
        t.prospecto_id,
        t.fecha_fin,
        ls.score_total,
        fn_region_pais(e.pais) AS region,
        (
          SELECT v.id FROM vendedores v
          WHERE v.activo = 1
            AND v.region = fn_region_pais(e.pais)
          LIMIT 1
        ) AS vendedor_id
      FROM trials t
      JOIN leads_scoring ls ON ls.prospecto_id = t.prospecto_id
      JOIN prospectos p ON p.id = t.prospecto_id
      JOIN empresas e ON e.id = p.empresa_id
      WHERE t.estado = 'Activo'
        AND DATEDIFF(t.fecha_fin, NOW()) BETWEEN 0 AND 5
        AND ls.score_total > 50
        AND NOT EXISTS (
          SELECT 1 FROM alertas_ventas av
          WHERE av.prospecto_id = t.prospecto_id
            AND av.estado = 'Pendiente'
        )
        ${dto?.region ? 'AND fn_region_pais(e.pais) = ?' : ''}
      `,
      dto?.region ? [dto.region] : [],
    );

    const creadas: string[] = [];

    for (const t of trials) {
      await this.alertasRepo.create({
        prospectoId: t.prospecto_id,
        vendedorId: t.vendedor_id ?? null,
        motivo: 'Trial_Por_Vencer',
        scoreMomento: t.score_total,
        estado: 'Pendiente',
      });
      creadas.push(t.prospecto_id);
    }

    return {
      message:
        creadas.length > 0
          ? 'Verificación completada'
          : 'Sin trials por vencer con score calificado',
      alertas_creadas: creadas.length,
      prospectos: creadas,
    };
  }
}
