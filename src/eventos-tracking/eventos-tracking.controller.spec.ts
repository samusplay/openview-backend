import { Test, TestingModule } from '@nestjs/testing';
import { EventosTrackingController } from './eventos-tracking.controller';
import { EventosTrackingService } from './eventos-tracking.service';

describe('EventosTrackingController', () => {
  let controller: EventosTrackingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EventosTrackingController],
      providers: [EventosTrackingService],
    }).compile();

    controller = module.get<EventosTrackingController>(EventosTrackingController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
