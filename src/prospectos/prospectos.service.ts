import { Injectable } from '@nestjs/common';
import { CreateProspectoDto } from './dto/create-prospecto.dto';
import { Prospecto } from './entities/prospecto.entity';
import { ProspectoRepository } from './prospecto.repository';

@Injectable()
export class ProspectosService {
  constructor(private readonly prospectoRepository: ProspectoRepository) {}

  async create(dto: CreateProspectoDto): Promise<Prospecto> {
    return await this.prospectoRepository.create(dto);
  }

  async findAll(): Promise<Prospecto[]> {
    return await this.prospectoRepository.findAll();
  }

  async findOne(id: string): Promise<Prospecto> {
    return await this.prospectoRepository.findOne(id);
  }
}