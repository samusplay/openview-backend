import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { OrdenCompra } from '../../ordenes-compra/entities/orden-compra.entity';
import { Prospecto } from '../../prospectos/entities/prospecto.entity';

export enum EstadoLicencia {
  ACTIVA = 'Activa',
  INACTIVA = 'Inactiva',
  EXPIRADA = 'Expirada',
}

@Entity('licencias')
export class Licencia {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'orden_id', type: 'char', length: 36 })
  ordenId!: string;

  // Una licencia pertenece a una única orden
  @OneToOne(() => OrdenCompra, { eager: false })
  @JoinColumn({ name: 'orden_id' })
  orden!: OrdenCompra;

  @Column({ name: 'prospecto_id', type: 'char', length: 36 })
  prospectoId!: string;

  @ManyToOne(() => Prospecto, { eager: false })
  @JoinColumn({ name: 'prospecto_id' })
  prospecto!: Prospecto;

  @Column({ name: 'clave_activacion', type: 'uuid', nullable: true, unique: true })
  claveActivacion!: string | null;

  @Column({ length: 50 })
  plan!: string;

  @Column({ name: 'max_usuarios', type: 'int' })
  maxUsuarios!: number;

  @Column({ type: 'date', name: 'fecha_inicio', nullable: true })
  fechaInicio!: Date | null;

  @Column({ type: 'date', name: 'fecha_expiracion', nullable: true })
  fechaExpiracion!: Date | null;

  @Column({ type: 'enum', enum: EstadoLicencia, default: EstadoLicencia.INACTIVA })
  estado!: EstadoLicencia;
}