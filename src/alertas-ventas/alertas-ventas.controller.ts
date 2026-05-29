import {
  Controller,
  Get,
  Patch,
  Post,
  Param,
  Body,
  Query,
} from '@nestjs/common';
import { AlertasVentasService } from './alertas-ventas.service';
import { UpdateAlertaDto } from './dto/update-alerta.dto';
import { VerificarVencimientosDto } from './dto/verificar-vencimientos.dto';

@Controller('alertas-ventas')
export class AlertasVentasController {
  constructor(private readonly service: AlertasVentasService) {}

  @Get()
  findAll(@Query('vendedor_id') vendedorId?: string) {
    return this.service.findAll(vendedorId);
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Patch(':id')
  updateEstado(@Param('id') id: string, @Body() dto: UpdateAlertaDto) {
    return this.service.updateEstado(id, dto);
  }

  @Post('verificar-vencimientos')
  verificarVencimientos(@Body() dto: VerificarVencimientosDto) {
    return this.service.verificarVencimientos(dto);
  }
}
