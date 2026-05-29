import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Prospecto } from '../../prospectos/entities/prospecto.entity';
import { Vendedor } from '../../vendedores/entities/vendedor.entity';

@Entity('interacciones_crm')
export class InteraccionCrm {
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

  @Column({ name: 'tipo_evento', length: 100 })
  tipoEvento!: string;

  @Column({ length: 50 })
  canal!: string;

  @Column({ length: 50 })
  resultado!: string;

  @Column({ type: 'text', nullable: true })
  notas!: string | null;

  @CreateDateColumn({ name: 'fecha' })
  fecha!: Date;
}