import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateOrdenDto } from './dto/create-orden.dto';
import { EstadoOrden, OrdenCompra } from './entities/orden-compra.entity';

@Injectable()
export class OrdenesCompraService {

  constructor(
    @InjectRepository(OrdenCompra)
    private readonly ordenRepo: Repository<OrdenCompra>,
  ) {}

  // POST /ordenes-compra — siempre inicia en Pendiente
  async create(dto: CreateOrdenDto): Promise<OrdenCompra> {
    const orden = this.ordenRepo.create({
      prospectoId: dto.prospecto_id,
      vendedorId:  dto.vendedor_id,
      monto:       dto.monto,
      moneda:      dto.moneda ?? 'USD',
      estado:      EstadoOrden.PENDIENTE,
    });
    return this.ordenRepo.save(orden);
  }

  // Lo usa PagosService para validar que la orden existe
  async findById(id: string): Promise<OrdenCompra> {
    const orden = await this.ordenRepo.findOne({ where: { id } });
    if (!orden) throw new NotFoundException(`Orden ${id} no encontrada`);
    return orden;
  }

  // Lo usa PagosService para marcar la orden como Completada
  async marcarCompletada(id: string): Promise<void> {
    await this.ordenRepo.update(id, { estado: EstadoOrden.COMPLETADA });
  }
}