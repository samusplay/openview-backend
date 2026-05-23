import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEmpresaDto } from './dto/create-empresa.dto';
import { Empresa, Tier } from './entities/empresa.entity';

@Injectable()
export class EmpresasRepository {
    constructor(
        @InjectRepository(Empresa)
        private readonly repo: Repository<Empresa>,
    ) { }

    //Hacemos un cast ara que lo convierta al tipo de dato
    async create(dto: CreateEmpresaDto): Promise<Empresa> {
        const empresa = this.repo.create({
            ...dto,
            tier: dto.tier as Tier,
        });
        return await this.repo.save(empresa);
    }

    async findAll(): Promise<Empresa[]> {
        return await this.repo.find();
    }

    async findOne(id: string): Promise<Empresa> {
        const empresa = await this.repo.findOne({ where: { id } });
        if (!empresa) {
            throw new NotFoundException(`Empresa con id ${id} no encontrada`);
        }
        return empresa;
    }
}