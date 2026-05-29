import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

@Injectable()
export class LicenciasService {

  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async findByProspecto(prospectoId: string) {
    const resultado = await this.dataSource.query(
      `SELECT l.id, l.clave_activacion, l.plan, l.max_usuarios,
              l.fecha_inicio, l.fecha_expiracion, l.estado
       FROM licencias l
       JOIN ordenes_compra o ON l.orden_id = o.id
       WHERE o.prospecto_id = ?
       ORDER BY l.fecha_inicio DESC
       LIMIT 1`,
      [prospectoId],
    );

    if (!resultado.length) {
      throw new NotFoundException(
        `No existe licencia activa para el prospecto ${prospectoId}`,
      );
    }

    return resultado[0];
  }
}