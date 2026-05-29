import { Prospecto } from '@/prospectos/entities/prospecto.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm';

export enum Tier {
  SMB = 'SMB',
  MID_MARKET = 'Mid-Market',
  ENTERPRISE = 'Enterprise',
}

@Entity('empresas')
export class Empresa {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 150 })
  nombre!: string;

  @Column({ length: 100 })
  industria!: string;

  @Column({ length: 100 })
  pais!: string;

  @Column({ name: 'numero_empleados' })
  numeroEmpleados!: number;

  //Relacion con los prospectos
  @OneToMany(() => Prospecto, (prospecto) => prospecto.empresa)
  prospectos!: Prospecto[];

  @Column({
    type: 'enum',
    enum: Tier,
    default: Tier.SMB,
  })
  tier!: Tier;


  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}