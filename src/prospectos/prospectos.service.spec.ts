import { Test, TestingModule } from '@nestjs/testing';
import { ProspectosService } from './prospectos.service';

describe('ProspectosService', () => {
  let service: ProspectosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProspectosService],
    }).compile();

    service = module.get<ProspectosService>(ProspectosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
