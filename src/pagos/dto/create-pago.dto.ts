import { z } from 'zod';

export const CreatePagoSchema = z.object({
  orden_id:           z.string().uuid('orden_id debe ser un UUID válido'),
  monto:              z.number().positive('El monto debe ser mayor a 0'),
  metodo:             z.string().min(1, 'El método de pago es requerido'),
  referencia_externa: z.string().optional(),
});

export type CreatePagoDto = z.infer<typeof CreatePagoSchema>;