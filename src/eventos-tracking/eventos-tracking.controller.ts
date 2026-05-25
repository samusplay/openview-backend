import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { CreateEventoTrackingDto } from './dto/create-evento-tracking.dto';
import { ResponseEventoTrackingDto } from './dto/response-evento-tracking.dto';
import { EventosTrackingService } from './eventos-tracking.service';

@Controller('eventos-tracking')
export class EventosTrackingController {
  constructor(private readonly eventosTrackingService: EventosTrackingService) {}

  @Post()
  async create(
    @Body() dto: CreateEventoTrackingDto,
  ): Promise<ResponseEventoTrackingDto> {
    const evento = await this.eventosTrackingService.create(dto);
    return {
      message: 'Evento registrado exitosamente',
      data: {
        id: evento.id,
        prospectoId: evento.prospectoId,
        tipoEvento: evento.tipoEvento,
        puntos: evento.puntos,
        metadata: evento.metadata,
        createdAt: evento.createdAt,
      },
    };
  }

  @Get(':prospectoId')
  async findByProspecto(
    @Param('prospectoId', ParseUUIDPipe) prospectoId: string,
  ): Promise<ResponseEventoTrackingDto> {
    const eventos = await this.eventosTrackingService.findByProspecto(prospectoId);
    return {
      message: 'Historial de eventos obtenido exitosamente',
      data: eventos.map((e) => ({
        id: e.id,
        prospectoId: e.prospectoId,
        tipoEvento: e.tipoEvento,
        puntos: e.puntos,
        metadata: e.metadata,
        createdAt: e.createdAt,
      })),
    };
  }
}