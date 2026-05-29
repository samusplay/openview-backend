import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const LeadScoringSchema = z.object({
  id: z.string(),
  prospectoId: z.string(),
  scoreTotal: z.number(),
  nivel: z.enum(['Frio', 'Tibio', 'Caliente']),
  logins7d: z.number(),
  featuresUsadas: z.number(),
  ultimaActividad: z.coerce.date().nullable(),
  updatedAt: z.coerce.date(),
});

export const ResponseLeadScoringSchema = z.object({
  message: z.string(),
  data: z.union([LeadScoringSchema, z.array(LeadScoringSchema)]),
});

export class ResponseLeadScoringDto extends createZodDto(ResponseLeadScoringSchema) {}