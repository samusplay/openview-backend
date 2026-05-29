import { Body, Controller, Get, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { CreateVendedorDto } from './dto/create-vendedor.dto';
import { ResponseVendedorDto } from './dto/response-vendedor.dto';
import { VendedoresService } from './vendedores.service';

@Controller('vendedores')
export class VendedoresController {
  constructor(private readonly vendedoresService: VendedoresService) {}

  @Post()
  async crear(@Body() dto: CreateVendedorDto): Promise<ResponseVendedorDto> {
    const vendedor = await this.vendedoresService.crear(dto);
    return {
      message: 'Vendedor registrado exitosamente',
      data: {
        id: vendedor.id,
        nombre: vendedor.nombre,
        email: vendedor.email,
        region: vendedor.region,
        activo: vendedor.activo,
      },
    };
  }

  @Get()
  async findAll(): Promise<ResponseVendedorDto> {
    const vendedores = await this.vendedoresService.findAll();
    return {
      message: 'Vendedores obtenidos exitosamente',
      data: vendedores.map((v) => ({
        id: v.id,
        nombre: v.nombre,
        email: v.email,
        region: v.region,
        activo: v.activo,
      })),
    };
  }

  @Get(':id')
  async findById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ResponseVendedorDto> {
    const vendedor = await this.vendedoresService.findById(id);
    return {
      message: 'Vendedor obtenido exitosamente',
      data: {
        id: vendedor.id,
        nombre: vendedor.nombre,
        email: vendedor.email,
        region: vendedor.region,
        activo: vendedor.activo,
      },
    };
  }
}