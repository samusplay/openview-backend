import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
} from 'typeorm';
import { Prospecto } from '../../prospectos/entities/prospecto.entity';

export enum TipoEvento {
  LOGIN = 'Login',
  VER_PRECIOS = 'Ver_Precios',
  CONFIGURAR_VOIP = 'Configurar_VoIP',
  INVITAR_COLEGA = 'Invitar_Colega',
  USAR_CALENDARIO = 'Usar_Calendario',
  DESCARGAR_TRIAL = 'Descargar_Trial',
}

export const PUNTOS_POR_EVENTO: Record<TipoEvento, number> = {
  [TipoEvento.LOGIN]: 5,
  [TipoEvento.VER_PRECIOS]: 20,
  [TipoEvento.CONFIGURAR_VOIP]: 25,
  [TipoEvento.INVITAR_COLEGA]: 30,
  [TipoEvento.USAR_CALENDARIO]: 15,
  [TipoEvento.DESCARGAR_TRIAL]: 10,
};

@Entity('eventos_tracking')
export class EventoTracking {
  @PrimaryGeneratedColumn('uuid')
  id !: string;

  @Column({ name: 'prospecto_id' })
  prospectoId !: string;

  @ManyToOne(() => Prospecto, { eager: false })
  @JoinColumn({ name: 'prospecto_id' })
  prospecto!: Prospecto;

  @Column({
    name: 'tipo_evento',
    type: 'enum',
    enum: TipoEvento,
  })
  tipoEvento !: TipoEvento;

  @Column()
  puntos !: number;

  @Column({ type: 'json', nullable: true })
  metadata !: Record<string, unknown> | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt !: Date;
}