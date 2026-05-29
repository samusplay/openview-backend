import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { CreateEventoTrackingDto } from './dto/create-evento-tracking.dto';
import { EventoTracking } from './entities/evento-tracking.entity';
import { EventoTrackingRepository } from './evento-tracking.repository';

@Injectable()
export class EventosTrackingService {
  constructor(
    private readonly eventoTrackingRepository: EventoTrackingRepository,
    //Generar eventos a nivel de aplicacion luego implemntamos Triggers a nivel de la DB2
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async create(dto: CreateEventoTrackingDto): Promise<EventoTracking> {
    // 1. Persiste el evento en la base de datos
    const evento = await this.eventoTrackingRepository.create(dto);

    // 2. Emite el evento de dominio — no sabe quién escucha
    this.eventEmitter.emit('evento.creado', {
      prospectoId: evento.prospectoId,
      tipoEvento: evento.tipoEvento,
      puntos: evento.puntos,
      eventoId: evento.id,
    });

    return evento;
  }

  async findByProspecto(prospectoId: string): Promise<EventoTracking[]> {
    return await this.eventoTrackingRepository.findByProspecto(prospectoId);
  }
}