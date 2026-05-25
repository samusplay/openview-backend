import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const EventoSchema = z.object({
  id: z.string(),
  prospectoId: z.string(),
  tipoEvento: z.enum([
    'Login',
    'Ver_Precios',
    'Configurar_VoIP',
    'Invitar_Colega',
    'Usar_Calendario',
    'Descargar_Trial',
  ]),
  puntos: z.number(),
  metadata: z.record(z.string(), z.unknown()).nullish(),
  createdAt: z.coerce.date(),
});

export const ResponseEventoTrackingSchema = z.object({
  message: z.string(),
  data: z.union([EventoSchema, z.array(EventoSchema)]),
});

export class ResponseEventoTrackingDto extends createZodDto(ResponseEventoTrackingSchema) {}