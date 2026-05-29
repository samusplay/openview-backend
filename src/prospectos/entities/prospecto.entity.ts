import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { Empresa } from '../../empresas/entities/empresa.entity';

export enum FuenteOrigen {
  GOOGLE_ADS = 'Google_Ads',
  EMAIL = 'Email',
  REFERIDO = 'Referido',
  ORGANICO = 'Organico',
}

@Entity('prospectos')
export class Prospecto {
  @PrimaryGeneratedColumn('uuid')
  id !: string;

  @Column({ unique: true, length: 150 })
  email!: string;

  @Column({ length: 150 })
  nombre!: string;

  @Column({ length: 100 })
  cargo !: string;

  @Column({
    name: 'fuente_origen',
    type: 'enum',
    enum: FuenteOrigen,
  })
  fuenteOrigen!: FuenteOrigen;

  @Column({ name: 'empresa_id' })
  empresaId!: string;

  @ManyToOne(() => Empresa, { eager: false })
  @JoinColumn({ name: 'empresa_id' })
  empresa!: Empresa;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}