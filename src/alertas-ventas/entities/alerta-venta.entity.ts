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
import { Vendedor } from '../../vendedores/entities/vendedor.entity';

export enum EstadoAlerta {
  PENDIENTE = 'Pendiente',
  EN_CONTACTO = 'En_Contacto',
  CERRADO_GANADO = 'Cerrado_Ganado',
  CERRADO_PERDIDO = 'Cerrado_Perdido',
}

@Entity('alertas_ventas')
export class AlertaVenta {
  @PrimaryGeneratedColumn('uuid')
  id !: string;

  @Column({ name: 'prospecto_id', type: 'char', length: 36 })
  prospectoId !: string;

  @ManyToOne(() => Prospecto, { eager: false })
  @JoinColumn({ name: 'prospecto_id' })
  prospecto !: Prospecto;

  @Column({ name: 'vendedor_id', type: 'char', length: 36 })
  vendedorId !: string;

  @ManyToOne(() => Vendedor, { eager: false })
  @JoinColumn({ name: 'vendedor_id' })
  vendedor !: Vendedor;

  @Column({ name: 'score_disparador', type: 'int' })
  scoreDisparador !: number;

  @Column({
    type: 'enum',
    enum: EstadoAlerta,
    default: EstadoAlerta.PENDIENTE,
  })
  estado !: EstadoAlerta;

  @Column({ type: 'text', nullable: true })
  notas !: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt !: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt !: Date;
}