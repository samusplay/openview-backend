import { Test, TestingModule } from '@nestjs/testing';
import { LeadsScoringService } from './leads-scoring.service';

describe('LeadsScoringService', () => {
  let service: LeadsScoringService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LeadsScoringService],
    }).compile();

    service = module.get<LeadsScoringService>(LeadsScoringService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
