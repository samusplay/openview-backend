import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CreateTrialSchema = z.object({
  prospectoId: z
    .string({ message: 'El prospecto es obligatorio' })
    .regex(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
      'Debe ser un UUID válido',
    ),

  versionPlan: z.enum(['Basic', 'Professional', 'Enterprise'], {
    message: 'El plan debe ser Basic, Professional o Enterprise',
  }),
});

export class CreateTrialDto extends createZodDto(CreateTrialSchema) {}