import { Injectable } from '@nestjs/common';
import { CreateDeclaracionJuradaDto } from './dto/create-declaracion-jurada.dto';
import { UpdateDeclaracionJuradaDto } from './dto/update-declaracion-jurada.dto';

@Injectable()
export class DeclaracionJuradaService {
  create(createDeclaracionJuradaDto: CreateDeclaracionJuradaDto) {
    return 'This action adds a new declaracionJurada';
  }

  findAll() {
    return `This action returns all declaracionJurada`;
  }

  findOne(id: number) {
    return `This action returns a #${id} declaracionJurada`;
  }

  update(id: number, updateDeclaracionJuradaDto: UpdateDeclaracionJuradaDto) {
    return `This action updates a #${id} declaracionJurada`;
  }

  remove(id: number) {
    return `This action removes a #${id} declaracionJurada`;
  }
}
