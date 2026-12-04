import { Test, TestingModule } from '@nestjs/testing';
import { GyorshajtasService } from './gyorshajtas.service.js';

describe('GyorshajtasService', () => {
  let service: GyorshajtasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GyorshajtasService],
    }).compile();

    service = module.get<GyorshajtasService>(GyorshajtasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
