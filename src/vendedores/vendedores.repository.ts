import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vendedor } from './entities/vendedor.entity';

@Injectable()
export class VendedoresRepository {
  constructor(
    @InjectRepository(Vendedor)
    private readonly repo: Repository<Vendedor>,
  ) {}

  async crear(data: Partial<Vendedor>): Promise<Vendedor> {
    const vendedor = this.repo.create(data);
    return this.repo.save(vendedor);
  }

  async findAll(): Promise<Vendedor[]> {
    return this.repo.find({
      where: { activo: true },
      order: { createdAt: 'ASC' },
    });
  }

  async findById(id: string): Promise<Vendedor | null> {
    return this.repo.findOne({ where: { id } });
  }

  async findByEmail(email: string): Promise<Vendedor | null> {
    return this.repo.findOne({ where: { email } });
  }

  async findByRegion(region: string): Promise<Vendedor | null> {
    return this.repo.findOne({
      where: { region, activo: true },
      order: { createdAt: 'ASC' },
    });
  }
}