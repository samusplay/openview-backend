import {
    Column,
    Entity,
    JoinColumn,
    OneToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { Prospecto } from '../../prospectos/entities/prospecto.entity';

export enum NivelProspecto {
  FRIO = 'Frio',
  TIBIO = 'Tibio',
  CALIENTE = 'Caliente',
}

@Entity('leads_scoring')
export class LeadScoring {
  @PrimaryGeneratedColumn('uuid')
  id !: string;

  @Column({ name: 'prospecto_id', unique: true })
  prospectoId !: string;

  @OneToOne(() => Prospecto, { eager: false })
  @JoinColumn({ name: 'prospecto_id' })
  prospecto!: Prospecto;

  @Column({ name: 'score_total', default: 0 })
  scoreTotal !: number;

  @Column({
    type: 'enum',
    enum: NivelProspecto,
    default: NivelProspecto.FRIO,
  })
  nivel !: NivelProspecto;

  @Column({ name: 'logins_7d', default: 0 })
  logins7d !: number;

  @Column({ name: 'features_usadas', default: 0 })
  featuresUsadas!: number;

  @Column({ name: 'ultima_actividad', type: 'datetime', nullable: true })
  ultimaActividad!: Date | null;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}