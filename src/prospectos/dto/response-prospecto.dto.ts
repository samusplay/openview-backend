import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const ProspectoSchema = z.object({
  id: z.string(),
  email: z.string(),
  nombre: z.string(),
  cargo: z.string(),
  fuenteOrigen: z.enum(['Google_Ads', 'Email', 'Referido', 'Organico']),
  empresaId: z.string(),
});

export const ResponseProspectoSchema = z.object({
  message: z.string(),
  data: z.union([ProspectoSchema, z.array(ProspectoSchema)]),
});

export class ResponseProspectoDto extends createZodDto(ResponseProspectoSchema) {}