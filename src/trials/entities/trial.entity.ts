import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { Prospecto } from '../../prospectos/entities/prospecto.entity';

export enum EstadoTrial {
  ACTIVO = 'Activo',
  EXPIRADO = 'Expirado',
  CONVERTIDO = 'Convertido',
  ABANDONADO = 'Abandonado',
}

export enum PlanTrial {
  BASIC = 'Basic',
  PROFESSIONAL = 'Professional',
  ENTERPRISE = 'Enterprise',
}

@Entity('trials')
export class Trial {
  @PrimaryGeneratedColumn('uuid')
  id !: string;

  @Column({ name: 'prospecto_id' })
  prospectoId !: string;

  @ManyToOne(() => Prospecto, { eager: false })
  @JoinColumn({ name: 'prospecto_id' })
  prospecto!: Prospecto;

  @Column({ name: 'fecha_inicio', type: 'date' })
  fechaInicio !: Date;

  @Column({ name: 'fecha_vencimiento', type: 'date' })
  fechaVencimiento !: Date;

  @Column({
    type: 'enum',
    enum: EstadoTrial,
    default: EstadoTrial.ACTIVO,
  })
  estado !: EstadoTrial;

  @Column({
    name: 'version_plan',
    type: 'enum',
    enum: PlanTrial,
    default: PlanTrial.BASIC,
  })
  versionPlan!: PlanTrial;

  @CreateDateColumn({ name: 'created_at' })
  createdAt !: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt !: Date;
}