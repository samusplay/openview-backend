import { Test, TestingModule } from '@nestjs/testing';
import { EventosTrackingService } from './eventos-tracking.service';

describe('EventosTrackingService', () => {
  let service: EventosTrackingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EventosTrackingService],
    }).compile();

    service = module.get<EventosTrackingService>(EventosTrackingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
