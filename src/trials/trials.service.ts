import { Injectable } from '@nestjs/common';
import { CreateTrialDto } from './dto/create-trial.dto';
import { UpdateTrialDto } from './dto/update-trial.dto';
import { Trial } from './entities/trial.entity';
import { TrialRepository } from './trial.repository';

@Injectable()
export class TrialsService {
  constructor(private readonly trialRepository: TrialRepository) {}

  async create(dto: CreateTrialDto): Promise<Trial> {
    return await this.trialRepository.create(dto);
  }

  async findByProspecto(prospectoId: string): Promise<Trial> {
    return await this.trialRepository.findByProspecto(prospectoId);
  }

  async update(id: string, dto: UpdateTrialDto): Promise<Trial> {
    return await this.trialRepository.update(id, dto);
  }
}