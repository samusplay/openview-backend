import { Injectable } from '@nestjs/common';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventoTracking, TipoEvento } from '../eventos-tracking/entities/evento-tracking.entity';
import { LeadsScoringRepository } from './leads-scoring.repository';

export interface EventoCreadoPayload {
  prospectoId: string;
  tipoEvento: string;
  puntos: number;
  eventoId: string;
}

@Injectable()
export class ScoringObserver {
  constructor(
    @InjectRepository(EventoTracking)
    private readonly eventoRepo: Repository<EventoTracking>,
    private readonly leadsScoringRepository: LeadsScoringRepository,
    private readonly eventEmitter: EventEmitter2,
  ) { }

  @OnEvent('evento.creado')
  async handle(payload: EventoCreadoPayload): Promise<void> {
    console.log('🔥 ScoringObserver disparado:', payload);
    const { prospectoId } = payload;

    // 1. Suma acumulada de todos los puntos del prospecto
    const result = await this.eventoRepo
      .createQueryBuilder('e')
      .select('SUM(e.puntos)', 'total')
      .where('e.prospecto_id = :prospectoId', { prospectoId })
      .getRawOne();

    const scoreTotal = Number(result?.total ?? 0);

    // 2. Logins en los últimos 7 días
    const hace7dias = new Date();
    hace7dias.setDate(hace7dias.getDate() - 7);

    const logins7d = await this.eventoRepo.count({
      where: {
        prospectoId,
        tipoEvento: TipoEvento.LOGIN,
      },
    });

    // 3. Features distintas usadas
    const featuresResult = await this.eventoRepo
      .createQueryBuilder('e')
      .select('COUNT(DISTINCT e.tipo_evento)', 'total')
      .where('e.prospecto_id = :prospectoId', { prospectoId })
      .getRawOne();

    const featuresUsadas = Number(featuresResult?.total ?? 0);

    // 4. Upsert en leads_scoring
    await this.leadsScoringRepository.upsertScore(
      prospectoId,
      scoreTotal,
      logins7d,
      featuresUsadas,
    );
    const lead = await this.leadsScoringRepository.findByProspecto(prospectoId);
    if (lead) {
      this.eventEmitter.emit('score.actualizado', {
        prospectoId,
        scoreTotal: lead.scoreTotal,
        nivel: lead.nivel,
      });
      console.log(`📢 Evento score.actualizado emitido: nivel=${lead.nivel}`);
    }
  }
}