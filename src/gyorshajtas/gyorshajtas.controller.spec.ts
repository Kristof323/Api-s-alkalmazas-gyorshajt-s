import { Test, TestingModule } from '@nestjs/testing';
import { GyorshajtasController } from './gyorshajtas.controller.js';
import { GyorshajtasService } from './gyorshajtas.service.js';

describe('GyorshajtasController', () => {
  let controller: GyorshajtasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GyorshajtasController],
      providers: [GyorshajtasService],
    }).compile();

    controller = module.get<GyorshajtasController>(GyorshajtasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
