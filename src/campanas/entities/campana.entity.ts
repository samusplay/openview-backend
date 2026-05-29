import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('campanas')
export class Campana {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 150 })
  nombre!: string;

  @Column({ length: 50 })
  tipo!: string;

  @Column({ length: 50, default: 'Activa' })
  estado!: string;

  @Column({ type: 'date', name: 'fecha_inicio' })
  fechaInicio!: Date;

  @Column({ type: 'date', name: 'fecha_fin', nullable: true })
  fechaFin!: Date | null;
}