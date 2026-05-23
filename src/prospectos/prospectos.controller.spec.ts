import { Test, TestingModule } from '@nestjs/testing';
import { ProspectosController } from './prospectos.controller';
import { ProspectosService } from './prospectos.service';

describe('ProspectosController', () => {
  let controller: ProspectosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProspectosController],
      providers: [ProspectosService],
    }).compile();

    controller = module.get<ProspectosController>(ProspectosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
