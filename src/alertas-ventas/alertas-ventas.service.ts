import { Injectable, NotFoundException } from '@nestjs/common';
import { AlertasVentasRepository } from './alertas-ventas.repository';
import { UpdateAlertaDto } from './dto/update-alerta.dto';
import { AlertaVenta } from './entities/alerta-venta.entity';

@Injectable()
export class AlertasVentasService {
  constructor(
    private readonly alertasRepository: AlertasVentasRepository,
  ) {}

  async findAll(): Promise<AlertaVenta[]> {
    return this.alertasRepository.findAll();
  }

  async findByVendedor(vendedorId: string): Promise<AlertaVenta[]> {
    return this.alertasRepository.findByVendedor(vendedorId);
  }

  async findById(id: string): Promise<AlertaVenta> {
    const alerta = await this.alertasRepository.findById(id);
    if (!alerta) {
      throw new NotFoundException(`Alerta con id ${id} no encontrada`);
    }
    return alerta;
  }

  async actualizar(id: string, dto: UpdateAlertaDto): Promise<AlertaVenta> {
    // Verificar que exista antes de actualizar
    await this.findById(id);

    const actualizada = await this.alertasRepository.actualizar(id, {
      estado: dto.estado as AlertaVenta['estado'],
      notas: dto.notas ?? null,
    });

    if (!actualizada) {
      throw new NotFoundException(`No se pudo actualizar la alerta ${id}`);
    }

    return actualizada;
  }
}