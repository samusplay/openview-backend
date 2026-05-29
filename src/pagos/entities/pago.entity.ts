import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { OrdenCompra } from '../../ordenes-compra/entities/orden-compra.entity';

export enum EstadoPago {
    PENDIENTE = 'Pendiente',
    COMPLETADO = 'Completado',
    FALLIDO = 'Fallido',
}

@Entity('pagos')
export class Pago {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({ name: 'orden_id', type: 'char', length: 36 })
    ordenId!: string;

    @ManyToOne(() => OrdenCompra, { eager: false })
    @JoinColumn({ name: 'orden_id' })
    orden!: OrdenCompra;

    @Column({ length: 50 })
    metodo!: string;

    @Column({ type: 'enum', enum: EstadoPago, default: EstadoPago.PENDIENTE })
    estado!: EstadoPago;

    @Column({ type: 'decimal', precision: 10, scale: 2, name: 'monto_pagado' })
    montoPagado!: number;

    // Por esto (añadiendo explícitamente type: 'varchar'):
    @Column({ type: 'varchar', name: 'referencia_externa', length: 255, nullable: true })
    referenciaExterna!: string | null;

    @CreateDateColumn({ name: 'fecha_pago' })
    fechaPago!: Date;
}