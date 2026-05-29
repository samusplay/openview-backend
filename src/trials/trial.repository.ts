import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTrialDto } from './dto/create-trial.dto';
import { UpdateTrialDto } from './dto/update-trial.dto';
import { EstadoTrial, PlanTrial, Trial } from './entities/trial.entity';

@Injectable()
export class TrialRepository {
  constructor(
    @InjectRepository(Trial)
    private readonly repo: Repository<Trial>,
  ) { }

  async create(dto: CreateTrialDto): Promise<Trial> {
    const trialActivo = await this.repo.findOne({
      where: {
        prospectoId: dto.prospectoId,
        estado: EstadoTrial.ACTIVO,
      },
    });

    if (trialActivo) {
      throw new BadRequestException(
        'El prospecto ya tiene un trial activo',
      );
    }

    const fechaInicio = new Date();
    const fechaVencimiento = new Date();
    fechaVencimiento.setDate(fechaVencimiento.getDate() + 60);

    const trial = this.repo.create({
      prospectoId: dto.prospectoId,
      versionPlan: dto.versionPlan as unknown as PlanTrial,
      fechaInicio,
      fechaVencimiento,
      estado: EstadoTrial.ACTIVO,
    });

    return await this.repo.save(trial);
  }

  async findByProspecto(prospectoId: string): Promise<Trial> {
    const trial = await this.repo.findOne({
      where: {
        prospectoId,
        estado: EstadoTrial.ACTIVO,
      },
      relations: ['prospecto'],
    });

    if (!trial) {
      throw new NotFoundException(
        `No se encontró trial activo para el prospecto ${prospectoId}`,
      );
    }

    return trial;
  }

  async update(id: string, dto: UpdateTrialDto): Promise<Trial> {
    const trial = await this.repo.findOne({ where: { id } });

    if (!trial) {
      throw new NotFoundException(`Trial con id ${id} no encontrado`);
    }

    trial.estado = dto.estado as unknown as EstadoTrial;
    return await this.repo.save(trial);
  }

  //metodos nuevos hu07
  async findActivosPorVencer(diasMaximos: number): Promise<Trial[]> {
    const hoy = new Date();
    const limite = new Date();
    limite.setDate(hoy.getDate() + diasMaximos);

    return this.repo
      .createQueryBuilder('t')
      .where('t.estado = :estado', { estado: 'Activo' })
      .andWhere('t.fecha_vencimiento <= :limite', { limite })
      .andWhere('t.fecha_vencimiento >= :hoy', { hoy })
      .getMany();
  }
}