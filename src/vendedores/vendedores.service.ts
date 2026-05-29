import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateVendedorDto } from './dto/create-vendedor.dto';
import { Vendedor } from './entities/vendedor.entity';
import { VendedoresRepository } from './vendedores.repository';

@Injectable()
export class VendedoresService {
  constructor(private readonly vendedoresRepository: VendedoresRepository) {}

  async crear(dto: CreateVendedorDto): Promise<Vendedor> {
    // Validar email único
    const existente = await this.vendedoresRepository.findByEmail(dto.email);
    if (existente) {
      throw new ConflictException(
        `Ya existe un vendedor registrado con el email ${dto.email}`,
      );
    }

    return this.vendedoresRepository.crear(dto);
  }

  async findAll(): Promise<Vendedor[]> {
    return this.vendedoresRepository.findAll();
  }

  async findById(id: string): Promise<Vendedor> {
    const vendedor = await this.vendedoresRepository.findById(id);
    if (!vendedor) {
      throw new NotFoundException(`Vendedor con id ${id} no encontrado`);
    }
    return vendedor;
  }
}