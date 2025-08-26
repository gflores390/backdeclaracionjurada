import { HttpStatus, Injectable, NotAcceptableException, NotFoundException } from '@nestjs/common';
import { CreateDeclaracionJuradaDto } from './dto/create-declaracion-jurada.dto';
import { UpdateDeclaracionJuradaDto } from './dto/update-declaracion-jurada.dto';
import { InjectModel } from '@nestjs/mongoose';
import { DeclaracionJurada } from './schemas/declaracion-jurada.schema';
import { Model } from 'mongoose';
import { PrinterService } from 'src/printer/printer.service';
import { getDeclaracionJuradaByIDReport } from 'src/reports';
import { PaginationDto } from 'src/common/dtos/pagination.dto';

@Injectable()
export class DeclaracionJuradaService {
  constructor(
    @InjectModel(DeclaracionJurada.name) private readonly declaracionModel: Model<DeclaracionJurada>,
    private readonly printerService: PrinterService
  ) { }

  async create(createDeclaracionJuradaDto: CreateDeclaracionJuradaDto): Promise<DeclaracionJurada> {
    createDeclaracionJuradaDto.compatibilidadSumatoria = this.calcularCompatibilidadSumatoria(createDeclaracionJuradaDto);
    const created = new this.declaracionModel(createDeclaracionJuradaDto);
    const declaracion = await created.save();
    if (!declaracion) {
      throw new NotAcceptableException({
        status: HttpStatus.NOT_FOUND,
        message: 'No se pudo crear la declaración jurada.'
      });
    }
    return declaracion;
  }

  async findAll(paginationDTO: PaginationDto): Promise<{ declaracion: DeclaracionJurada[]; totalPages: number }> {
    const { limit = 10, offset = 1 } = paginationDTO;
    const declaracion = await this.declaracionModel.find()
      .skip((offset - 1) * limit)
      .limit(limit).exec();
    const count = await this.declaracionModel.countDocuments().exec();
    const totalPages = Math.ceil(count / limit);
    if (declaracion.length === 0) {
      throw new NotAcceptableException({
        status: HttpStatus.NOT_FOUND,
        message: 'No se pudo encontrar la declaración jurada.'
      });
    }
    return { declaracion, totalPages };
  }

  async findAllPersonas(): Promise<DeclaracionJurada[]> {
    const declaracion = await this.declaracionModel.find(
      {},
      {
        datosPersonales: true,
      }

    ).exec();
    if (!declaracion) {
      throw new NotAcceptableException({
        status: HttpStatus.NOT_FOUND,
        message: 'No se pudo encontrar la declaración jurada.'
      });
    }
    return declaracion;
  }

  async findAllExpedido(expedido: string): Promise<DeclaracionJurada[]> {
    // Busca declaraciones juradas donde 'expedido' coincida exactamente (sin importar mayúsculas/minúsculas).
    // Usa regex con ^ y $ para coincidencia exacta y 'i' para case-insensitive.
    const declaracion = await this.declaracionModel.find({
      'datosPersonales.documentoIdentidad.expedido': {
        $regex: new RegExp(`^${expedido.trim().toUpperCase()}$`, 'i')
      },
    }).exec();
    if (!declaracion) {
      throw new NotAcceptableException({
        status: HttpStatus.NOT_FOUND,
        message: 'No se pudo encontrar la declaración jurada.'
      });
    }
    return declaracion;
  }

  async findPersona(parametro: string): Promise<DeclaracionJurada> {
    // Busca declaraciones juradas donde 'parametro' coincida exactamente (sin importar mayúsculas/minúsculas).
    // Usa regex con ^ y $ para coincidencia exacta y 'i' para case-insensitive.
    const declaracion = await this.declaracionModel.findOne({
      $or: [
        {
          // Busca coincidencia exacta en número de documento (CI)
          // ^ y $ aseguran que toda la cadena coincida exactamente
          // flag 'i' hace la búsqueda insensible a mayúsculas/minúsculas
          'datosPersonales.documentoIdentidad.numero': new RegExp(`^${parametro.trim().toUpperCase()}$`, 'i')
        },
        {
          // Busca que el parámetro aparezca en cualquier parte del nombre (LIKE)
          // Sin ^ ni $ para permitir coincidencia parcial
          // flag 'i' insensible a mayúsculas/minúsculas
          'datosPersonales.nombres': new RegExp(parametro.trim(), 'i')
        },
        {
          // Busca coincidencia al inicio del apellido paterno
          // ^ asegura que la cadena comience con el parámetro
          // Sin $ permite que haya más texto después
          // flag 'i' insensible a mayúsculas/minúsculas
          'datosPersonales.paterno': new RegExp(`^${parametro.trim().toUpperCase()}`, 'i')
        },
        {
          // Busca coincidencia exacta en apellido materno
          // ^ y $ aseguran que toda la cadena coincida exactamente
          // flag 'i' insensible a mayúsculas/minúsculas
          'datosPersonales.materno': new RegExp(`^${parametro.trim().toUpperCase()}$`, 'i')
        },
        {
          // Busca coincidencia exacta en apellido de casada
          // ^ y $ aseguran que toda la cadena coincida exactamente
          // flag 'i' insensible a mayúsculas/minúsculas
          'datosPersonales.apellidoCasada': new RegExp(`^${parametro.trim().toUpperCase()}$`, 'i')
        },
      ]
    }).exec();
    if (!declaracion) {
      throw new NotAcceptableException({
        status: HttpStatus.NOT_FOUND,
        message: 'No se pudo encontrar la declaración jurada.'
      });
    }
    return declaracion;
  }

  async findOne(id: string): Promise<DeclaracionJurada> {
    const declaracion = await this.declaracionModel.findOne({ _id: id }).exec();
    if (!declaracion) {
      throw new NotAcceptableException({
        status: HttpStatus.NOT_FOUND,
        message: 'No se pudo encontrar la declaración jurada.'
      });
    }
    return declaracion;
  }

  async findOnePersona(id: string): Promise<DeclaracionJurada> {
    const declaracion = await this.declaracionModel.findOne(
      { _id: id },
      {
        datosPersonales: true,
      }
    ).exec();
    if (!declaracion) {
      throw new NotAcceptableException({
        status: HttpStatus.NOT_FOUND,
        message: 'No se pudo encontrar la declaración jurada.'
      });
    }
    return declaracion;
  }

  async update(id: string, updateDeclaracionJuradaDto: UpdateDeclaracionJuradaDto): Promise<DeclaracionJurada> {
    updateDeclaracionJuradaDto.compatibilidadSumatoria = this.calcularCompatibilidadSumatoria(updateDeclaracionJuradaDto);
    const declaracion = await this.declaracionModel.findByIdAndUpdate(
      { _id: id },
      { $set: updateDeclaracionJuradaDto },
      { new: true }
    ).exec();

    if (!declaracion) {
      throw new NotAcceptableException({
        status: HttpStatus.NOT_FOUND,
        message: 'No se pudo encontrar la declaración jurada.'
      });
    }
    return declaracion;
  }

  async remove(id: string) {
    const declaracion = await this.declaracionModel.findOneAndDelete({ _id: id }).exec();
    if (!declaracion) {
      throw new NotAcceptableException({
        status: HttpStatus.NOT_FOUND,
        message: 'No se pudo encontrar la declaración jurada.'
      });
    }
    return declaracion;
  }

  // reporte
  async declaracionJuradaById(id: string) {
    const declaracion = await this.findOne(id);
    if (!declaracion) {
      throw new NotFoundException(`No existe una declaración jurada con el ID ${id}`);
    }
    const docDefinition = getDeclaracionJuradaByIDReport(declaracion);
    const pdfDoc = this.printerService.createdPdf(docDefinition);
    return pdfDoc;
  }

  private calcularCompatibilidadSumatoria(dto: CreateDeclaracionJuradaDto | UpdateDeclaracionJuradaDto) {
    let sumatoria = 0;
    sumatoria += dto.actividadDocenteAdministrativa?.reduce(
      (acc, act) => acc + ((act.totalGanadoTotalBs || 0) + (act.bonoDeAntiguedad || 0)), 0
    ) || 0;

    sumatoria += dto.actividadExtraUniversitaria?.reduce(
      (acc, act) => acc + ((act.totalGanado || 0)), 0
    ) || 0;

    sumatoria += dto.actividadAdministrativa?.reduce(
      (acc, act) => acc + ((act.totalGanado || 0)), 0
    ) || 0;

    sumatoria += dto.profesionalJubilado?.reduce(
      (acc, act) => acc + ((act.montoTitular || 0)), 0
    ) || 0;

    // TODO: HAY QUE AVERIGUAR COMO FUNCIONA LA LOGICA DE ESTE
    // Compatibilidades opcionales(texto)
    const compatHorario = (dto.actividadDocenteAdministrativa?.length || 0) > 1 ? "INCOMPATIBLE" : "COMPATIBLE";
    const compatCarga = (dto.actividadAdministrativa?.length || 0) > 2 ? "INCOMPATIBLE" : "COMPATIBLE";
    const compatSalarial = sumatoria > 20000 ? "INCOMPATIBLE" : "COMPATIBLE";
    return {
      CompatibilidadHorario: compatHorario,
      CompatibilidadCargaHorario: compatCarga,
      CompatibilidadSalarial: compatSalarial,
      sumatoriaTotal: sumatoria
    };
  }
}
