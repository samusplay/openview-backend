import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
//No hay create ya que eso lo Hace el observer
export const UpdateAlertaSchema = z.object({
  estado: z.enum(
    ['Pendiente', 'En_Contacto', 'Cerrado_Ganado', 'Cerrado_Perdido'],
    { message: 'Estado inválido' },
  ),
  notas: z.string().max(500, 'Máximo 500 caracteres').optional(),
});

export class UpdateAlertaDto extends createZodDto(UpdateAlertaSchema) {}