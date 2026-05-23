import { Injectable } from '@nestjs/common';

import { CreateEmpresaDto } from './dto/create-empresa.dto';
import { EmpresasRepository } from './empresa.repository';
import { Empresa } from './entities/empresa.entity';

@Injectable()
export class EmpresasService {
    constructor(private readonly empresasRepository: EmpresasRepository) { }

    async create(dto: CreateEmpresaDto): Promise<Empresa> {
        return await this.empresasRepository.create(dto);
    }

    async findAll(): Promise<Empresa[]> {
        return await this.empresasRepository.findAll();
    }

    async findOne(id: string): Promise<Empresa> {
        return await this.empresasRepository.findOne(id);
    }
}