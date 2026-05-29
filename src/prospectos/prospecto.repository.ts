import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProspectoDto } from './dto/create-prospecto.dto';
import { FuenteOrigen, Prospecto } from './entities/prospecto.entity';


@Injectable()
export class ProspectoRepository {
    constructor(
        @InjectRepository(Prospecto)
        private readonly repo: Repository<Prospecto>,
    ) { }

    async create(dto: CreateProspectoDto): Promise<Prospecto> {
        const existe = await this.repo.findOne({ where: { email: dto.email } });
        if (existe) {
            throw new ConflictException(`El email ${dto.email} ya está registrado`);
        }

        const prospecto = this.repo.create({
            email: dto.email,
            nombre: dto.nombre,
            cargo: dto.cargo,
            fuenteOrigen: dto.fuenteOrigen as unknown as FuenteOrigen,
            empresaId: dto.empresaId,
        });

        return await this.repo.save(prospecto);
    }

    async findAll(): Promise<Prospecto[]> {
        return await this.repo.find({ relations: ['empresa'] });
    }

    async findOne(id: string): Promise<Prospecto> {
        const prospecto = await this.repo.findOne({
            where: { id },
            relations: ['empresa'],
        });
        if (!prospecto) {
            throw new NotFoundException(`Prospecto con id ${id} no encontrado`);
        }
        return prospecto;
    }

    async findByEmail(email: string): Promise<Prospecto | null> {
        return await this.repo.findOne({ where: { email } });
    }

    async findByIdConEmpresa(id: string): Promise<Prospecto | null> {
        return this.repo.findOne({
            where: { id },
            relations: ['empresa'],
        });
    }
}