import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateTrialDto } from './dto/create-trial.dto';
import { ResponseTrialDto } from './dto/response-trial.dto';
import { UpdateTrialDto } from './dto/update-trial.dto';
import { TrialsCronService } from './trials-cron.service';
import { TrialsService } from './trials.service';


@Controller('trials')
export class TrialsController {
  constructor(
    private readonly trialsService: TrialsService,
    private readonly trialsCronService: TrialsCronService,
  ) { }

  @Post()
  async create(@Body() dto: CreateTrialDto): Promise<ResponseTrialDto> {
    const trial = await this.trialsService.create(dto);
    return {
      message: 'Trial iniciado exitosamente',
      data: {
        id: trial.id,
        prospectoId: trial.prospectoId,
        fechaInicio: trial.fechaInicio,
        fechaVencimiento: trial.fechaVencimiento,
        estado: trial.estado,
        versionPlan: trial.versionPlan,
      },
    };
  }

  @Get('prospecto/:prospectoId')
  async findByProspecto(
    @Param('prospectoId', ParseUUIDPipe) prospectoId: string,
  ): Promise<ResponseTrialDto> {
    const trial = await this.trialsService.findByProspecto(prospectoId);
    return {
      message: 'Trial activo encontrado',
      data: {
        id: trial.id,
        prospectoId: trial.prospectoId,
        fechaInicio: trial.fechaInicio,
        fechaVencimiento: trial.fechaVencimiento,
        estado: trial.estado,
        versionPlan: trial.versionPlan,
      },
    };
  }

  @Patch(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateTrialDto,
  ): Promise<ResponseTrialDto> {
    const trial = await this.trialsService.update(id, dto);
    return {
      message: 'Trial actualizado exitosamente',
      data: {
        id: trial.id,
        prospectoId: trial.prospectoId,
        fechaInicio: trial.fechaInicio,
        fechaVencimiento: trial.fechaVencimiento,
        estado: trial.estado,
        versionPlan: trial.versionPlan,
      },
    };
  }

  //Endpoint Prueba alertas
  @Post('check-vencimientos')
  async checkVencimientos() {
    const resultado = await this.trialsCronService.checkVencimientos();
    return {
      message: 'Verificación de vencimientos ejecutada manualmente',
      data: resultado,
    };
  }

}