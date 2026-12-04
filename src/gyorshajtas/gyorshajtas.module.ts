import { Module } from '@nestjs/common';
import { GyorshajtasService } from './gyorshajtas.service.js';
import { GyorshajtasController } from './gyorshajtas.controller.js';

@Module({
  controllers: [GyorshajtasController],
  providers: [GyorshajtasService],
})
export class GyorshajtasModule {}
