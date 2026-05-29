import { Test, TestingModule } from '@nestjs/testing';
import { AlertasVentasService } from './alertas-ventas.service';

describe('AlertasVentasService', () => {
  let service: AlertasVentasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AlertasVentasService],
    }).compile();

    service = module.get<AlertasVentasService>(AlertasVentasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
