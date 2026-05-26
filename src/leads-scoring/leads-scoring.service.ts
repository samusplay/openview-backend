import { Injectable, NotFoundException } from '@nestjs/common';
import { LeadScoring } from './entities/lead-scoring.entity';
import { LeadsScoringRepository } from './leads-scoring.repository';

//Actua de para lectura nada mas
@Injectable()
export class LeadsScoringService {
  constructor(
    private readonly leadsScoringRepository: LeadsScoringRepository,
  ) {}

  async findByProspecto(prospectoId: string): Promise<LeadScoring> {
    const lead = await this.leadsScoringRepository.findByProspecto(prospectoId);
    if (!lead) {
      throw new NotFoundException(
        `No se encontró scoring para el prospecto ${prospectoId}`,
      );
    }
    return lead;
  }

  async findCalientes(): Promise<LeadScoring[]> {
    return await this.leadsScoringRepository.findCalientes();
  }
}