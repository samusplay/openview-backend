import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AlertaVenta, EstadoAlerta, TipoAlerta } from './entities/alerta-venta.entity';

@Injectable()
export class AlertasVentasRepository {
    constructor(
        @InjectRepository(AlertaVenta)
        private readonly repo: Repository<AlertaVenta>,
    ) { }

    async crear(data: Partial<AlertaVenta>): Promise<AlertaVenta> {
        const alerta = this.repo.create(data);
        return this.repo.save(alerta);
    }

    async findById(id: string): Promise<AlertaVenta | null> {
        return this.repo.findOne({
            where: { id },
            
            relations: {
                prospecto: {
                    empresa: true,
                },
                vendedor: true,
            },
        });
    }

    async findByVendedor(vendedorId: string): Promise<AlertaVenta[]> {
        return this.repo.find({
            where: { vendedorId },
           
            relations: {
                prospecto: {
                    empresa: true,
                },
                vendedor: true,
            },
            order: { scoreDisparador: 'DESC', createdAt: 'DESC' },
        });
    }

    async findAll(): Promise<AlertaVenta[]> {
        return this.repo.find({
            
            relations: {
                prospecto: {
                    empresa: true,
                },
                vendedor: true,
            },
            order: { createdAt: 'DESC' },
        });
    }

    async findPendientePorProspecto(
        prospectoId: string,
    ): Promise<AlertaVenta | null> {
        return this.repo.findOne({
            where: {
                prospectoId,
                estado: EstadoAlerta.PENDIENTE,
            },
        });
    }

    async actualizar(
        id: string,
        data: Partial<AlertaVenta>,
    ): Promise<AlertaVenta | null> {
        await this.repo.update(id, data);
        return this.findById(id);
    }

    //metodo Para buscar para buscar la laerta por tipo de Trial
    async findPendienteTrialPorProspecto(prospectoId: string): Promise<AlertaVenta | null> {
        return this.repo.findOne({
            where: {
                prospectoId,
                estado: EstadoAlerta.PENDIENTE,
                tipo: TipoAlerta.TRIAL_VENCIMIENTO,
            },
        });
    }
}