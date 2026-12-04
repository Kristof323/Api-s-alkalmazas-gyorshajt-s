import { Injectable } from '@nestjs/common';
import { CreateGyorshajtaDto } from './dto/create-gyorshajta.dto.js';
import { UpdateGyorshajtaDto } from './dto/update-gyorshajta.dto.js';

@Injectable()
export class GyorshajtasService {
  create(createGyorshajtaDto: CreateGyorshajtaDto) {
    return 'This action adds a new gyorshajta';
  }

  findAll() {
    return `This action returns all gyorshajtas`;
  }

  findOne(id: number) {
    return `This action returns a #${id} gyorshajta`;
  }

  update(id: number, updateGyorshajtaDto: UpdateGyorshajtaDto) {
    return `This action updates a #${id} gyorshajta`;
  }

  remove(id: number) {
    return `This action removes a #${id} gyorshajta`;
  }
}
