import { Injectable, Logger } from '@nestjs/common';
import { CreatePsgUnidadAcademicaDto } from './dto/create-psg_unidad_academica.dto';
import { UpdatePsgUnidadAcademicaDto } from './dto/update-psg_unidad_academica.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { PsgUnidadAcademica } from './entities/psg_unidad_academica.entity';
import { Repository } from 'typeorm';
import { PaginationDto } from 'src/common/dto/PaginationParams.dto';

@Injectable()
export class PsgUnidadAcademicaService {
  private readonly logger = new Logger('PsgUnidadAcademicaService');

  constructor(
    @InjectRepository(PsgUnidadAcademica)
    private readonly psgUnidadAcademicaRepository: Repository<PsgUnidadAcademica>,
  ) { }
  create(createPsgUnidadAcademicaDto: CreatePsgUnidadAcademicaDto) {
    return 'This action adds a new psgUnidadAcademica';
  }

  async findAll(paginationDTO: PaginationDto) {
    const { limit = 10, page = 1, search = '' } = paginationDTO;
    const unidad = await this.psgUnidadAcademicaRepository.find({
      take: limit,
      skip: (page - 1) * limit,
    });

    return unidad;
  }

  findOne(id: number) {
    return this.psgUnidadAcademicaRepository.findOne({ where: { idUnidadAcademica: id } });
  }

  update(id: number, updatePsgUnidadAcademicaDto: UpdatePsgUnidadAcademicaDto) {
    return this.psgUnidadAcademicaRepository.update({ idUnidadAcademica: id }, updatePsgUnidadAcademicaDto);
  }

  remove(id: number) {
    return this.psgUnidadAcademicaRepository.delete({ idUnidadAcademica: id });
  }
}
