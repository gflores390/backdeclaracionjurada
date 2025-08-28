import { HttpStatus, Injectable, NotAcceptableException, NotFoundException } from '@nestjs/common';
import { CreateDeclaracionJuradaDto } from './dto/create-declaracion-jurada.dto';
import { UpdateDeclaracionJuradaDto } from './dto/update-declaracion-jurada.dto';
import { InjectModel } from '@nestjs/mongoose';
import { DeclaracionJurada } from './schemas/declaracion-jurada.schema';
import { Model } from 'mongoose';
import { PrinterService } from 'src/printer/printer.service';
import { getDeclaracionJuradaByIDReport } from 'src/reports';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { DatosPersonales } from './schemas/datos-personales.schema';
import mongoose from 'mongoose';

@Injectable()
export class DeclaracionJuradaService {
  constructor(
    @InjectModel(DeclaracionJurada.name) private readonly declaracionModel: Model<DeclaracionJurada>,
    private readonly printerService: PrinterService,
    @InjectModel(DatosPersonales.name)
    private readonly datosPersonalesModel: Model<DatosPersonales>
  ) { }

  async upsertDeclaracion(createDeclaracionJuradaDto: CreateDeclaracionJuradaDto): Promise<DeclaracionJurada> {
    createDeclaracionJuradaDto.compatibilidadSumatoria = this.calcularCompatibilidadSumatoria(createDeclaracionJuradaDto);

    const datosPersonales = await this.datosPersonalesModel.findOneAndUpdate(
      { 'documentoIdentidad.numero': createDeclaracionJuradaDto.datosPersonales.documentoIdentidad.numero },
      createDeclaracionJuradaDto.datosPersonales,
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    const declaracion = new this.declaracionModel({
      ...createDeclaracionJuradaDto,
      datosPersonales: new mongoose.Types.ObjectId(datosPersonales._id as mongoose.Types.ObjectId),
    });

    await declaracion.save();
    if (!declaracion) {
      throw new NotAcceptableException({
        status: HttpStatus.NOT_FOUND,
        message: 'No se pudo crear la declaración jurada.'
      });
    }
    return declaracion;
  }

  async existeCarnet(ci: string): Promise<boolean> {
    return (await this.datosPersonalesModel.findOne({
      "documentoIdentidad.numero": ci
    })) ? true : false;
  }

  async findAll(paginationDTO: PaginationDto): Promise<{ declaracion: DeclaracionJurada[]; totalPages: number }> {
    const { limit = 10, offset = 1 } = paginationDTO;
    const declaracion = await this.declaracionModel.find()
      .populate({ path: "datosPersonales", select: "-__v -_id", })
      .sort({ _id: -1 })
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

  async findAllExpedido(expedido: string): Promise<DatosPersonales[]> {
    // Busca declaraciones juradas donde 'expedido' coincida exactamente (sin importar mayúsculas/minúsculas).
    // Usa regex con ^ y $ para coincidencia exacta y 'i' para case-insensitive.
    const declaracion = await this.datosPersonalesModel.find(
      {
        'documentoIdentidad.expedido': {
          $regex: new RegExp(`^${expedido.trim().toUpperCase()}$`, 'i')
        },
      },
      {
        __v: 0
      }
    )
      .exec();
    if (!declaracion) {
      throw new NotAcceptableException({
        status: HttpStatus.NOT_FOUND,
        message: 'No se pudo encontrar la declaración jurada.'
      });
    }
    return declaracion;
  }

  async findPersona(parametro: string): Promise<DatosPersonales> {
    // Busca declaraciones juradas donde 'parametro' coincida exactamente (sin importar mayúsculas/minúsculas).
    // Usa regex con ^ y $ para coincidencia exacta y 'i' para case-insensitive.
    const declaracion = await this.datosPersonalesModel.findOne({
      $or: [
        {
          // Busca coincidencia exacta en número de documento (CI)
          // ^ y $ aseguran que toda la cadena coincida exactamente
          // flag 'i' hace la búsqueda insensible a mayúsculas/minúsculas
          'documentoIdentidad.numero': new RegExp(`^${parametro.trim().toUpperCase()}$`, 'i')
        },
        {
          // Busca que el parámetro aparezca en cualquier parte del nombre (LIKE)
          // Sin ^ ni $ para permitir coincidencia parcial
          // flag 'i' insensible a mayúsculas/minúsculas
          'nombres': new RegExp(parametro.trim(), 'i')
        },
        {
          // Busca coincidencia al inicio del apellido paterno
          // ^ asegura que la cadena comience con el parámetro
          // Sin $ permite que haya más texto después
          // flag 'i' insensible a mayúsculas/minúsculas
          'paterno': new RegExp(`^${parametro.trim().toUpperCase()}`, 'i')
        },
        {
          // Busca coincidencia exacta en apellido materno
          // ^ y $ aseguran que toda la cadena coincida exactamente
          // flag 'i' insensible a mayúsculas/minúsculas
          'materno': new RegExp(`^${parametro.trim().toUpperCase()}$`, 'i')
        },
        {
          // Busca coincidencia exacta en apellido de casada
          // ^ y $ aseguran que toda la cadena coincida exactamente
          // flag 'i' insensible a mayúsculas/minúsculas
          'apellidoCasada': new RegExp(`^${parametro.trim().toUpperCase()}$`, 'i')
        },
      ]
    }, {
      __v: 0
    })
      .exec();
    if (!declaracion) {
      throw new NotAcceptableException({
        status: HttpStatus.NOT_FOUND,
        message: 'No se pudo encontrar la persona.'
      });
    }
    return declaracion;
  }

  async findOne(id: string): Promise<DeclaracionJurada> {
    const declaracion = await this.declaracionModel.findOne({ _id: id })
      .populate({ path: "datosPersonales", select: "-__v -_id" })
      .exec();
    if (!declaracion) {
      throw new NotAcceptableException({
        status: HttpStatus.NOT_FOUND,
        message: 'No se pudo encontrar la declaración jurada.'
      });
    }
    return declaracion;
  }

  async findOnePersona(id: string): Promise<DatosPersonales> {
    const declaracion = await this.datosPersonalesModel.findOne(
      { _id: id },
      {
        datosPersonales: true,
        __v: false,
      }
    )
      .exec();
    if (!declaracion) {
      throw new NotAcceptableException({
        status: HttpStatus.NOT_FOUND,
        message: 'No se pudo encontrar la persona.'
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
    const declaracion = await this.declaracionModel.findOneAndDelete({ _id: id })
      .populate({ path: "datosPersonales", select: "-__v -_id" })
      .exec();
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
    sumatoria += dto.actividadDocenteAdministrativa?.data?.reduce(
      (acc, act) => acc + ((act.totalGanadoBs || 0)), 0
    ) || 0;

    sumatoria += dto.actividadDocenteAdministrativa?.bonoDeAntiguedad || 0;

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
    const compatHorario = "INCOMPATIBLE";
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
