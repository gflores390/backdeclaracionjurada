import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Res, HttpStatus } from '@nestjs/common';
import { PsgUnidadAcademicaService } from './psg_unidad_academica.service';
import { CreatePsgUnidadAcademicaDto } from './dto/create-psg_unidad_academica.dto';
import { UpdatePsgUnidadAcademicaDto } from './dto/update-psg_unidad_academica.dto';
import { PaginationDto } from 'src/common/dto/PaginationParams.dto';
import { ResponseStatus } from 'src/common/response';

@Controller('psg-unidad-academica')
export class PsgUnidadAcademicaController {
  constructor(private readonly psgUnidadAcademicaService: PsgUnidadAcademicaService) { }

  @Post()
  create(@Body() createPsgUnidadAcademicaDto: CreatePsgUnidadAcademicaDto) {
    return this.psgUnidadAcademicaService.create(createPsgUnidadAcademicaDto);
  }

  @Get()
  async findAll(@Query() paginationDTO: PaginationDto, @Res() res) {
    try {
      const unidad = await this.psgUnidadAcademicaService.findAll(paginationDTO);
      return res.status(200).json({
        status: ResponseStatus.Success,
        statusCode: HttpStatus.OK,
        message: 'Lista de unidades académicas obtenida exitosamente.',
        data: unidad,
      });
    } catch (error) {
      return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'error',
        message: error.message || 'Error al obtener la lista de unidades académicas.',
      });
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Res() res) {
    try {
      const unidad = await this.psgUnidadAcademicaService.findOne(+id);
      return res.status(200).json({
        status: ResponseStatus.Success,
        statusCode: HttpStatus.OK,
        message: 'Unidad académica obtenida exitosamente.',
        data: unidad,
      });
    } catch (error) {
      return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'error',
        message: error.message || 'Error al obtener la lista de unidades académicas.',
      });
    }
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePsgUnidadAcademicaDto: UpdatePsgUnidadAcademicaDto) {
    return this.psgUnidadAcademicaService.update(+id, updatePsgUnidadAcademicaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.psgUnidadAcademicaService.remove(+id);
  }
}
