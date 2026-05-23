import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const TrialSchema = z.object({
  id: z.string(),
  prospectoId: z.string(),
  fechaInicio: z.coerce.date(),
  fechaVencimiento: z.coerce.date(),
  estado: z.enum(['Activo', 'Expirado', 'Convertido', 'Abandonado']),
  versionPlan: z.enum(['Basic', 'Professional', 'Enterprise']),
});

export const ResponseTrialSchema = z.object({
  message: z.string(),
  data: TrialSchema,
});

export class ResponseTrialDto extends createZodDto(ResponseTrialSchema) {}