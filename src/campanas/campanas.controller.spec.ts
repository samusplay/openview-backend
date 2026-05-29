import { Test, TestingModule } from '@nestjs/testing';
import { CampanasController } from './campanas.controller';
import { CampanasService } from './campanas.service';

describe('CampanasController', () => {
  let controller: CampanasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CampanasController],
      providers: [CampanasService],
    }).compile();

    controller = module.get<CampanasController>(CampanasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
