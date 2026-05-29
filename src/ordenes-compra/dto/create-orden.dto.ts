import { z } from 'zod';

export const CreateOrdenSchema = z.object({
  prospecto_id: z.string().uuid('prospecto_id debe ser un UUID válido'),
  vendedor_id:  z.string().uuid('vendedor_id debe ser un UUID válido'),
  monto:        z.number().positive('monto debe ser mayor a 0'),
  moneda:       z.string().optional().default('USD'),
});

export type CreateOrdenDto = z.infer<typeof CreateOrdenSchema>;