import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LeadScoring, NivelProspecto } from './entities/lead-scoring.entity';


@Injectable()
export class LeadsScoringRepository {
  constructor(
    @InjectRepository(LeadScoring)
    private readonly repo: Repository<LeadScoring>,
  ) {}

  async upsertScore(
    prospectoId: string,
    scoreTotal: number,
    logins7d: number,
    featuresUsadas: number,
  ): Promise<LeadScoring> {
    const nivel = this.calcularNivel(scoreTotal);

    let lead = await this.repo.findOne({ where: { prospectoId } });

    if (lead) {
      lead.scoreTotal = scoreTotal;
      lead.nivel = nivel;
      lead.logins7d = logins7d;
      lead.featuresUsadas = featuresUsadas;
      lead.ultimaActividad = new Date();
    } else {
      lead = this.repo.create({
        prospectoId,
        scoreTotal,
        nivel,
        logins7d,
        featuresUsadas,
        ultimaActividad: new Date(),
      });
    }

    return await this.repo.save(lead);
  }

  async findByProspecto(prospectoId: string): Promise<LeadScoring | null> {
    return await this.repo.findOne({ where: { prospectoId } });
  }

  async findCalientes(): Promise<LeadScoring[]> {
    return await this.repo.find({
      where: { nivel: NivelProspecto.CALIENTE },
      order: { scoreTotal: 'DESC' },
      relations: ['prospecto'],
    });
  }

  private calcularNivel(score: number): NivelProspecto {
    if (score >= 71) return NivelProspecto.CALIENTE;
    if (score >= 31) return NivelProspecto.TIBIO;
    return NivelProspecto.FRIO;
  }
}