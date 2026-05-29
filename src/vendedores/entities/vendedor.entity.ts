import {
    Column,
    CreateDateColumn,
    Entity,
    PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('vendedores')
export class Vendedor {
  @PrimaryGeneratedColumn('uuid')
  id !: string;

  @Column({ type: 'varchar', length: 100 })
  nombre !: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  email !: string;

  @Column({ type: 'varchar', length: 50 })
  region !: string;

  @Column({ type: 'boolean', default: true })
  activo !: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt !: Date;
}