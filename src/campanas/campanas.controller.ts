import { Controller } from '@nestjs/common';
import { CampanasService } from './campanas.service';

@Controller('campanas')
export class CampanasController {
  constructor(private readonly campanasService: CampanasService) {}
}
