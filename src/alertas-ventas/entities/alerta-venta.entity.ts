import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Prospecto } from '../../prospectos/entities/prospecto.entity';
import { Vendedor } from '../../vendedores/entities/vendedor.entity';

@Entity('alertas_ventas')
export class AlertaVenta {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'prospecto_id' })
  prospectoId: string;

  @Column({ name: 'vendedor_id', nullable: true })
  vendedorId: string;

  @Column({ nullable: true })
  motivo: string;

  @Column({ name: 'score_momento', nullable: true })
  scoreMomento: number;

  @Column({
    type: 'enum',
    enum: ['Pendiente', 'En_Contacto', 'Cerrado_Ganado', 'Cerrado_Perdido'],
    default: 'Pendiente',
  })
  estado: string;

  @CreateDateColumn({ name: 'creada_en' })
  creadaEn: Date;

  @Column({ name: 'atendida_en', nullable: true })
  atendidaEn: Date;

  @ManyToOne(() => Prospecto)
  @JoinColumn({ name: 'prospecto_id' })
  prospecto: Prospecto;

  @ManyToOne(() => Vendedor)
  @JoinColumn({ name: 'vendedor_id' })
  vendedor: Vendedor;
}
