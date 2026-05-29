import { Body, Controller, Post } from '@nestjs/common';
import { CreateOrdenDto, CreateOrdenSchema } from './dto/create-orden.dto';
import { OrdenesCompraService } from './ordenes-compra.service';

@Controller('ordenes-compra')
export class OrdenesCompraController {
  constructor(private readonly ordenesCompraService: OrdenesCompraService) {}

  @Post()
  create(@Body() body: unknown) {
    const dto: CreateOrdenDto = CreateOrdenSchema.parse(body);
    return this.ordenesCompraService.create(dto);
  }
}