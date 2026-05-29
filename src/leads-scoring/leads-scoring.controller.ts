import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ResponseLeadScoringDto } from './dto/response-lead-scoring.dto';
import { LeadsScoringService } from './leads-scoring.service';

@Controller('leads-scoring')
export class LeadsScoringController {
  constructor(private readonly leadsScoringService: LeadsScoringService) {}

  @Get('calientes')
  async findCalientes(): Promise<ResponseLeadScoringDto> {
    const leads = await this.leadsScoringService.findCalientes();
    return {
      message: 'Prospectos calientes obtenidos exitosamente',
      data: leads.map((l) => ({
        id: l.id,
        prospectoId: l.prospectoId,
        scoreTotal: l.scoreTotal,
        nivel: l.nivel,
        logins7d: l.logins7d,
        featuresUsadas: l.featuresUsadas,
        ultimaActividad: l.ultimaActividad,
        updatedAt: l.updatedAt,
      })),
    };
  }

  @Get(':prospectoId')
  async findByProspecto(
    @Param('prospectoId', ParseUUIDPipe) prospectoId: string,
  ): Promise<ResponseLeadScoringDto> {
    const lead = await this.leadsScoringService.findByProspecto(prospectoId);
    return {
      message: 'Score del prospecto obtenido exitosamente',
      data: {
        id: lead.id,
        prospectoId: lead.prospectoId,
        scoreTotal: lead.scoreTotal,
        nivel: lead.nivel,
        logins7d: lead.logins7d,
        featuresUsadas: lead.featuresUsadas,
        ultimaActividad: lead.ultimaActividad,
        updatedAt: lead.updatedAt,
      },
    };
  }
}