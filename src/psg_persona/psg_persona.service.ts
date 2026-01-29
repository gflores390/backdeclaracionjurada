import { Injectable } from '@nestjs/common';
import { CreatePsgPersonaDto } from './dto/create-psg_persona.dto';
import { UpdatePsgPersonaDto } from './dto/update-psg_persona.dto';

@Injectable()
export class PsgPersonaService {
  create(createPsgPersonaDto: CreatePsgPersonaDto) {
    return 'This action adds a new psgPersona';
  }

  findAll() {
    return `This action returns all psgPersona`;
  }

  findOne(id: number) {
    return `This action returns a #${id} psgPersona`;
  }

  update(id: number, updatePsgPersonaDto: UpdatePsgPersonaDto) {
    return `This action updates a #${id} psgPersona`;
  }

  remove(id: number) {
    return `This action removes a #${id} psgPersona`;
  }
}
