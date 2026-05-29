import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AlertaVenta } from './entities/alerta-venta.entity';

@Injectable()
export class AlertasVentasRepository {
  constructor(
    @InjectRepository(AlertaVenta)
    private readonly repo: Repository<AlertaVenta>,
  ) {}

  async findAll(vendedorId?: string): Promise<AlertaVenta[]> {
    const query = this.repo
      .createQueryBuilder('alerta')
      .leftJoinAndSelect('alerta.prospecto', 'prospecto')
      .leftJoinAndSelect('alerta.vendedor', 'vendedor')
      .orderBy('alerta.scoreMomento', 'DESC');

    if (vendedorId) {
      query.where('alerta.vendedorId = :vendedorId', { vendedorId });
    }

    return query.getMany();
  }

  async findById(id: string): Promise<AlertaVenta> {
    return this.repo.findOne({
      where: { id },
      relations: ['prospecto', 'vendedor'],
    });
  }

  async findPendienteByProspecto(prospectoId: string): Promise<AlertaVenta> {
    return this.repo.findOne({
      where: { prospectoId, estado: 'Pendiente' },
    });
  }

  async create(data: Partial<AlertaVenta>): Promise<AlertaVenta> {
    const alerta = this.repo.create(data);
    return this.repo.save(alerta);
  }

  async updateEstado(id: string, estado: string): Promise<AlertaVenta> {
    await this.repo.update(id, { estado });
    return this.findById(id);
  }
}
