import { Test, TestingModule } from '@nestjs/testing';
import { InteraccionesCrmService } from './interacciones-crm.service';

describe('InteraccionesCrmService', () => {
  let service: InteraccionesCrmService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [InteraccionesCrmService],
    }).compile();

    service = module.get<InteraccionesCrmService>(InteraccionesCrmService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
