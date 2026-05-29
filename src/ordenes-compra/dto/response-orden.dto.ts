import { z } from 'zod';
import { EstadoOrden } from '../entities/orden-compra.entity';

export const ResponseOrdenSchema = z.object({
  id:          z.string().uuid(),
  prospectoId: z.string().uuid(),
  vendedorId:  z.string().uuid(),
  monto:       z.number(),
  moneda:      z.string(),
  estado:      z.nativeEnum(EstadoOrden),
  fechaOrden:  z.date(),
});

export type ResponseOrdenDto = z.infer<typeof ResponseOrdenSchema>;