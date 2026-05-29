import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post
} from '@nestjs/common';
import { CreateEmpresaDto } from './dto/create-empresa.dto';
import { ResponseEmpresaDto } from './dto/response-empresa.dto';
import { EmpresasService } from './empresas.service';

@Controller('empresas')
export class EmpresasController {
  constructor(private readonly empresasService: EmpresasService) { }

  @Post()
  async create(@Body() dto: CreateEmpresaDto): Promise<ResponseEmpresaDto> {
    const empresa = await this.empresasService.create(dto);
    return {
      message: 'Empresa registrada exitosamente',
      data: {
        id: empresa.id,
        nombre: empresa.nombre,
        industria: empresa.industria,
      },
    };
  }

  @Get()
  async findAll(): Promise<ResponseEmpresaDto> {
    const empresas = await this.empresasService.findAll();
    return {
      message: 'Empresas obtenidas exitosamente',
      data: empresas.map((e) => ({
        id: e.id,
        nombre: e.nombre,
        industria: e.industria,
      })),
    };
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ResponseEmpresaDto> {
    const empresa = await this.empresasService.findOne(id);
    return {
      message: 'Empresa encontrada',
      data: {
        id: empresa.id,
        nombre: empresa.nombre,
        industria: empresa.industria,
      },
    };
  }
}