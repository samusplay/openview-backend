import { Test, TestingModule } from '@nestjs/testing';
import { AlertasVentasController } from './alertas-ventas.controller';
import { AlertasVentasService } from './alertas-ventas.service';

describe('AlertasVentasController', () => {
  let controller: AlertasVentasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AlertasVentasController],
      providers: [AlertasVentasService],
    }).compile();

    controller = module.get<AlertasVentasController>(AlertasVentasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
