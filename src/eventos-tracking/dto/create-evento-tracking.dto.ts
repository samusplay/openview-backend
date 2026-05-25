
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CreateEventoTrackingSchema = z.object({
  prospectoId: z
    .string({ message: 'El prospecto es obligatorio' })
    .regex(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
      'Debe ser un UUID válido',
    ),

  tipoEvento: z.enum(
    [
      'Login',
      'Ver_Precios',
      'Configurar_VoIP',
      'Invitar_Colega',
      'Usar_Calendario',
      'Descargar_Trial',
    ],
    { message: 'Tipo de evento no válido' },
  ),

  metadata: z.record(z.string(), z.unknown()).nullish(),
});

export class CreateEventoTrackingDto extends createZodDto(CreateEventoTrackingSchema) {}