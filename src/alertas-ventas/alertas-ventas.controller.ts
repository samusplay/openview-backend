import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Query,
} from '@nestjs/common';
import { AlertasVentasService } from './alertas-ventas.service';
import { ResponseAlertaDto } from './dto/response-alerta.dto';
import { UpdateAlertaDto } from './dto/update-alerta.dto';
import { AlertaVenta } from './entities/alerta-venta.entity';

@Controller('alertas-ventas')
export class AlertasVentasController {
  constructor(private readonly alertasService: AlertasVentasService) {}

  @Get()
  async findAll(
    @Query('vendedor_id') vendedorId?: string,
  ): Promise<ResponseAlertaDto> {
    const alertas = vendedorId
      ? await this.alertasService.findByVendedor(vendedorId)
      : await this.alertasService.findAll();

    return {
      message: vendedorId
        ? 'Alertas del vendedor obtenidas exitosamente'
        : 'Alertas obtenidas exitosamente',
      data: alertas.map((a) => this.mapAlerta(a)),
    };
  }

  @Get(':id')
  async findById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ResponseAlertaDto> {
    const alerta = await this.alertasService.findById(id);
    return {
      message: 'Alerta obtenida exitosamente',
      data: this.mapAlerta(alerta),
    };
  }

  @Patch(':id')
  async actualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAlertaDto,
  ): Promise<ResponseAlertaDto> {
    const alerta = await this.alertasService.actualizar(id, dto);
    return {
      message: 'Alerta actualizada exitosamente',
      data: this.mapAlerta(alerta),
    };
  }

  private mapAlerta(a: AlertaVenta) {
    // Calculamos el nivel en base al score que disparó la alerta
    const nivelCalculado = a.scoreDisparador && a.scoreDisparador >= 80 
      ? 'Caliente' 
      : a.scoreDisparador && a.scoreDisparador >= 50 
        ? 'Tibio' 
        : 'Frío';

    return {
      id: a.id,
      tipo: a.tipo,
      prospectoId: a.prospectoId,
      prospectoNombre: a.prospecto?.nombre,
      empresaNombre: a.prospecto?.empresa?.nombre, 
      nivel: nivelCalculado, 
      vendedorId: a.vendedorId,
      vendedorNombre: a.vendedor?.nombre,
      scoreDisparador: a.scoreDisparador,
      diasRestantes: a.diasRestantes,
      estado: a.estado,
      notas: a.notas,
      createdAt: a.createdAt,
      updatedAt: a.updatedAt,
    };
  }
}