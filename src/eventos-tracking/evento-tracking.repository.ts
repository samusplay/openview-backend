import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEventoTrackingDto } from './dto/create-evento-tracking.dto';
import { EventoTracking, PUNTOS_POR_EVENTO, TipoEvento } from './entities/evento-tracking.entity';


@Injectable()
export class EventoTrackingRepository {
  constructor(
    @InjectRepository(EventoTracking)
    private readonly repo: Repository<EventoTracking>,
  ) {}

  async create(dto: CreateEventoTrackingDto): Promise<EventoTracking> {
    const tipoEvento = dto.tipoEvento as unknown as TipoEvento;
    const puntos = PUNTOS_POR_EVENTO[tipoEvento];

    const evento = this.repo.create({
      prospectoId: dto.prospectoId,
      tipoEvento,
      puntos,
      metadata: dto.metadata ?? null,
    });

    return await this.repo.save(evento);
  }

  async findByProspecto(prospectoId: string): Promise<EventoTracking[]> {
    return await this.repo.find({
      where: { prospectoId },
      order: { createdAt: 'DESC' },
    });
  }
}