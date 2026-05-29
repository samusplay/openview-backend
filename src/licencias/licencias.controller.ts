import { Controller, Get, Param, ParseUUIDPipe } from '@nestjs/common';
import { LicenciasService } from './licencias.service';

@Controller('licencias')
export class LicenciasController {
  constructor(private readonly licenciasService: LicenciasService) {}

  @Get(':prospecto_id')
  findByProspecto(@Param('prospecto_id', ParseUUIDPipe) prospectoId: string) {
    return this.licenciasService.findByProspecto(prospectoId);
  }
}