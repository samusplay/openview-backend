import { ProspectoRepository } from '@/prospectos/prospecto.repository';
import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { VendedoresRepository } from '../vendedores/vendedores.repository';
import { AlertasVentasRepository } from './alertas-ventas.repository';
import { EstadoAlerta, TipoAlerta } from './entities/alerta-venta.entity';

export interface ScoreActualizadoPayload {
    prospectoId: string;
    scoreTotal: number;
    nivel: string;
}

@Injectable()
export class AlertasObserver {
    private readonly logger = new Logger(AlertasObserver.name);

    constructor(
        private readonly alertasRepository: AlertasVentasRepository,
        private readonly vendedoresRepository: VendedoresRepository,
        private readonly prospectosRepository: ProspectoRepository,
    ) { }

    @OnEvent('score.actualizado')
    async handle(payload: ScoreActualizadoPayload): Promise<void> {
        this.logger.log(`🚨 AlertasObserver disparado: ${JSON.stringify(payload)}`);

        // 1. Solo procesar si el prospecto llegó a Caliente
        if (payload.nivel !== 'Caliente') {
            this.logger.log(`Nivel ${payload.nivel} — no genera alerta`);
            return;
        }

        // 2. Evitar duplicados: si ya hay una alerta Pendiente, no crear otra
        const alertaExistente = await this.alertasRepository.findPendientePorProspecto(
            payload.prospectoId,
        );
        if (alertaExistente) {
            this.logger.log(
                `Prospecto ${payload.prospectoId} ya tiene alerta pendiente — se omite`,
            );
            return;
        }

        // 3. Obtener prospecto con su empresa para saber el país (región)
        const prospecto = await this.prospectosRepository.findByIdConEmpresa(
            payload.prospectoId,
        );
        if (!prospecto || !prospecto.empresa) {
            this.logger.warn(`Prospecto ${payload.prospectoId} sin empresa asociada`);
            return;
        }

        const region = prospecto.empresa.pais;

        // 4. Buscar vendedor de esa región
        const vendedor = await this.vendedoresRepository.findByRegion(region);
        if (!vendedor) {
            this.logger.warn(
                `No hay vendedor disponible para región ${region}`,
            );
            return;
        }

        // 5. Crear la alerta
        // 5. Crear la alerta
        await this.alertasRepository.crear({
            prospectoId: payload.prospectoId,
            vendedorId: vendedor.id,
            tipo: TipoAlerta.SCORE_CALIENTE,
            scoreDisparador: payload.scoreTotal,
            estado: EstadoAlerta.PENDIENTE,
        });

        this.logger.log(
            `✅ Alerta creada para vendedor ${vendedor.nombre} (${region})`,
        );
    }
}