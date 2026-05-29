import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Prospecto } from '../../prospectos/entities/prospecto.entity';
import { Vendedor } from '../../vendedores/entities/vendedor.entity';

export enum EstadoOrden {
  PENDIENTE = 'Pendiente',
  COMPLETADA = 'Completada',
  CANCELADA = 'Cancelada',
}

@Entity('ordenes_compra')
export class OrdenCompra {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'prospecto_id', type: 'char', length: 36 })
  prospectoId!: string;

  @ManyToOne(() => Prospecto, { eager: false })
  @JoinColumn({ name: 'prospecto_id' })
  prospecto!: Prospecto;

  @Column({ name: 'vendedor_id', type: 'char', length: 36 })
  vendedorId!: string;

  @ManyToOne(() => Vendedor, { eager: false })
  @JoinColumn({ name: 'vendedor_id' })
  vendedor!: Vendedor;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  monto!: number;

  @Column({ length: 10, default: 'USD' })
  moneda!: string;

  @Column({ type: 'enum', enum: EstadoOrden, default: EstadoOrden.PENDIENTE })
  estado!: EstadoOrden;

  @CreateDateColumn({ name: 'fecha_orden' })
  fechaOrden!: Date;
}