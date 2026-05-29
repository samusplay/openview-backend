import { Controller } from '@nestjs/common';
import { InteraccionesCrmService } from './interacciones-crm.service';

@Controller('interacciones-crm')
export class InteraccionesCrmController {
  constructor(private readonly interaccionesCrmService: InteraccionesCrmService) {}
}
