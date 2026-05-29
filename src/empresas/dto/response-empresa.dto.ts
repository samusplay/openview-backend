import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const ResponseEmpresaSchema = z.object({
    message: z.string(),
    data: z.union([
        z.object({
            id: z.string().uuid(),
            nombre: z.string(),
            industria: z.string(),
        }),
        z.array(
            z.object({
                id: z.string().regex(
                    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
                    'Debe ser un UUID válido'
                ),
                nombre: z.string(),
                industria: z.string(),
            }),
        ),
    ]),
});

export class ResponseEmpresaDto extends createZodDto(ResponseEmpresaSchema) { }