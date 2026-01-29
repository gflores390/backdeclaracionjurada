import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PsgPersonaService } from './psg_persona.service';
import { CreatePsgPersonaDto } from './dto/create-psg_persona.dto';
import { UpdatePsgPersonaDto } from './dto/update-psg_persona.dto';

@Controller('psg-persona')
export class PsgPersonaController {
  constructor(private readonly psgPersonaService: PsgPersonaService) {}

  @Post()
  create(@Body() createPsgPersonaDto: CreatePsgPersonaDto) {
    return this.psgPersonaService.create(createPsgPersonaDto);
  }

  @Get()
  findAll() {
    return this.psgPersonaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.psgPersonaService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePsgPersonaDto: UpdatePsgPersonaDto) {
    return this.psgPersonaService.update(+id, updatePsgPersonaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.psgPersonaService.remove(+id);
  }
}
