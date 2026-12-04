import { PartialType } from '@nestjs/mapped-types';
import { CreateGyorshajtaDto } from './create-gyorshajta.dto.js';

export class UpdateGyorshajtaDto extends PartialType(CreateGyorshajtaDto) {}
