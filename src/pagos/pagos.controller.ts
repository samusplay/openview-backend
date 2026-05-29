import { Body, Controller, Post } from '@nestjs/common';
import { CreatePagoDto, CreatePagoSchema } from './dto/create-pago.dto';
import { PagosService } from './pagos.service';

@Controller('pagos')
export class PagosController {
  constructor(private readonly pagosService: PagosService) {}

  @Post()
  procesarPago(@Body() body: unknown) {
    const dto: CreatePagoDto = CreatePagoSchema.parse(body);
    return this.pagosService.procesarPago(dto);
  }
}