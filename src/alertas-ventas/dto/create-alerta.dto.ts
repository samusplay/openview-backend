import { IsString, IsUUID, IsOptional, IsNumber } from 'class-validator';

export class CreateAlertaDto {
  @IsUUID()
  prospectoId: string;

  @IsUUID()
  @IsOptional()
  vendedorId?: string;

  @IsString()
  motivo: string;

  @IsNumber()
  @IsOptional()
  scoreMomento?: number;
}
