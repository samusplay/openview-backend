import { IsOptional, IsString, IsIn } from 'class-validator';

export class VerificarVencimientosDto {
  @IsOptional()
  @IsString()
  @IsIn(['LATAM', 'NA', 'EMEA'])
  region?: string;
}
