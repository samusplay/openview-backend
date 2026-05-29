import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const UpdateTrialSchema = z.object({
  estado: z.enum(['Activo', 'Expirado', 'Convertido', 'Abandonado'], {
    message: 'Estado no válido',
  }),
});

export class UpdateTrialDto extends createZodDto(UpdateTrialSchema) {}