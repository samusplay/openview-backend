import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { CreateProspectoDto } from './dto/create-prospecto.dto';
import { ResponseProspectoDto } from './dto/response-prospecto.dto';
import { ProspectosService } from './prospectos.service';

@Controller('prospectos')
export class ProspectosController {
  constructor(private readonly prospectosService: ProspectosService) {}

  //Crear Prospectos
  @Post()
  async create(@Body() dto: CreateProspectoDto): Promise<ResponseProspectoDto> {
    const prospecto = await this.prospectosService.create(dto);
    return {
      message: 'Prospecto registrado exitosamente',
      data: {
        id: prospecto.id,
        email: prospecto.email,
        nombre: prospecto.nombre,
        cargo: prospecto.cargo,
        fuenteOrigen: prospecto.fuenteOrigen,
        empresaId: prospecto.empresaId,
      },
    };
  }

  //enconmtrar todos
  @Get()
  async findAll(): Promise<ResponseProspectoDto> {
    const prospectos = await this.prospectosService.findAll();
    return {
      message: 'Prospectos obtenidos exitosamente',
      data: prospectos.map((p) => ({
        id: p.id,
        email: p.email,
        nombre: p.nombre,
        cargo: p.cargo,
        fuenteOrigen: p.fuenteOrigen,
        empresaId: p.empresaId,
      })),
    };
  }

  //encontrar por el id
  @Get(':id')
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ResponseProspectoDto> {
    const prospecto = await this.prospectosService.findOne(id);
    return {
      message: 'Prospecto encontrado',
      data: {
        id: prospecto.id,
        email: prospecto.email,
        nombre: prospecto.nombre,
        cargo: prospecto.cargo,
        fuenteOrigen: prospecto.fuenteOrigen,
        empresaId: prospecto.empresaId,
      },
    };
  }
}