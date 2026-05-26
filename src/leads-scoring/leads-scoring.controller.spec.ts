import { Test, TestingModule } from '@nestjs/testing';
import { LeadsScoringController } from './leads-scoring.controller';
import { LeadsScoringService } from './leads-scoring.service';

describe('LeadsScoringController', () => {
  let controller: LeadsScoringController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LeadsScoringController],
      providers: [LeadsScoringService],
    }).compile();

    controller = module.get<LeadsScoringController>(LeadsScoringController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
