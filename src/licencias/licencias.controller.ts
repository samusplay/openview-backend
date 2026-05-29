import { Controller, Get, Param, ParseUUIDPipe } from '@nestjs/common';
import { LicenciasService } from './licencias.service';

@Controller('licencias')
export class LicenciasController {
  constructor(private readonly licenciasService: LicenciasService) {}

  // GET /licencias/:prospecto_id
  @Get(':prospecto_id')
  findByProspecto(@Param('prospecto_id', ParseUUIDPipe) prospectoId: string) {
    return this.licenciasService.findByProspecto(prospectoId);
  }

  // GET /licencias/reportes/calientes
  @Get('reportes/calientes')
  prospectoCalientes() {
    return this.licenciasService.prospectoCalientes();
  }

  // GET /licencias/reportes/vendedores
  @Get('reportes/vendedores')
  resumenVendedores() {
    return this.licenciasService.resumenVendedores();
  }

  // GET /licencias/reportes/activas
  @Get('reportes/activas')
  licenciasActivas() {
    return this.licenciasService.licenciasActivas();
  }

  // GET /licencias/reportes/funnel
  @Get('reportes/funnel')
  funnelConversion() {
    return this.licenciasService.funnelConversion();
  }
}
