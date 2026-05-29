import { Test, TestingModule } from '@nestjs/testing';
import { InteraccionesCrmController } from './interacciones-crm.controller';
import { InteraccionesCrmService } from './interacciones-crm.service';

describe('InteraccionesCrmController', () => {
  let controller: InteraccionesCrmController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [InteraccionesCrmController],
      providers: [InteraccionesCrmService],
    }).compile();

    controller = module.get<InteraccionesCrmController>(InteraccionesCrmController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
