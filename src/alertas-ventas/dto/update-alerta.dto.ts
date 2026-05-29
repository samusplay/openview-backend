import { IsString, IsIn } from 'class-validator';

export class UpdateAlertaDto {
  @IsString()
  @IsIn(['En_Contacto', 'Cerrado_Ganado', 'Cerrado_Perdido'])
  estado: string;
}
