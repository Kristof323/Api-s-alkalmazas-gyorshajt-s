import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { GyorshajtasService } from './gyorshajtas.service.js';
import { CreateGyorshajtaDto } from './dto/create-gyorshajta.dto.js';
import { UpdateGyorshajtaDto } from './dto/update-gyorshajta.dto.js';

@Controller('gyorshajtas')
export class GyorshajtasController {
  constructor(private readonly gyorshajtasService: GyorshajtasService) {}

  @Post()
  create(@Body() createGyorshajtaDto: CreateGyorshajtaDto) {
    return this.gyorshajtasService.create(createGyorshajtaDto);
  }

  @Get()
  findAll() {
    return this.gyorshajtasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.gyorshajtasService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateGyorshajtaDto: UpdateGyorshajtaDto) {
    return this.gyorshajtasService.update(+id, updateGyorshajtaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.gyorshajtasService.remove(+id);
  }
}
