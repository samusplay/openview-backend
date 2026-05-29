import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

//Esquema para validar 
export const CreateEmpresaSchema = z.object({
    nombre: z
        .string({ message: 'El nombre de la empresa es obligatorio y debe ser texto' })
        .min(2, 'El nombre debe tener al menos 2 caracteres')
        .max(150, 'El nombre no puede superar 150 caracteres'),

    industria: z
        .string({ message: 'La industria es obligatoria' })
        .min(2, 'La industria debe tener al menos 2 caracteres')
        .max(100, 'La industria no puede superar 100 caracteres'),

    pais: z
        .string({ message: 'El país es obligatorio' })
        .min(2, 'El país debe tener al menos 2 caracteres')
        .max(100, 'El país no puede superar 100 caracteres'),

    numeroEmpleados: z
        .number({ message: 'El número de empleados es obligatorio y debe ser numérico' })
        .int('Debe ser un número entero')
        .positive('Debe ser mayor a 0'),
        
    tier: z.enum(['SMB', 'Mid-Market', 'Enterprise'], {
        message: 'El tier debe ser SMB, Mid-Market o Enterprise',
    }),
});

export class CreateEmpresaDto extends createZodDto(CreateEmpresaSchema) { }