import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrinterService } from 'src/printer/printer.service';
// import { getDeclaracionJuradaByIDReport } from 'src/reports';
import { HttpService } from '@nestjs/axios';
import { JwtService } from '@nestjs/jwt';
import { DeclaracionJuradaRepository } from './declaracion-jurada.repository';
import { CreateFormularioDto } from './dto/create-declaracion-jurada.dto';
import { PsgFormulario } from './entities';
import { CreateOtpDto, OtpSoporteDto } from './dto/create-otp.dto';
import * as speakeasy from 'speakeasy';
import { randomBytes } from 'crypto';
import { DataSource } from 'typeorm';
import { FormularioPdf } from 'src/reports/declaracion-jurada.interface';
import { declaracionByIDPDF } from 'src/reports';

@Injectable()
export class DeclaracionJuradaService {
    constructor(
        private readonly printerService: PrinterService,
        private readonly httpService: HttpService,
        private readonly jwtService: JwtService,

        private readonly declaracionJuradaRepository: DeclaracionJuradaRepository,
        private readonly dataSource: DataSource,
    ) { }

    // todo: ejemplo
    async create(createDeclaracionJuradaDto: string): Promise<{ saludo: string; }> {
        console.log('DTO recibido en el servicio:', createDeclaracionJuradaDto);
        return { saludo: `respuesta: ${createDeclaracionJuradaDto}` };
    }

    private async obtenerCorrelativoFormulario(idGestion: number): Promise<number> {
        const ultimoRecibo =
            await this.declaracionJuradaRepository.obtenerCorrelativoFormulario(idGestion);
        return ultimoRecibo.nroDeclaracion ? ultimoRecibo.nroDeclaracion + 1 : 1;
    }

    async crearFormulario(dto: CreateFormularioDto): Promise<void> {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        dto.numeroDeclaracion = await this.obtenerCorrelativoFormulario(dto.idGestion);
        await this.declaracionJuradaRepository.crearFormulario(dto, queryRunner);
        await queryRunner.commitTransaction();
        await queryRunner.release();
    }


    //   // TODO: SI NO EXISTE LLENAR EL FORMULARIO.
    //   async existeCarnet(ci: string): Promise<{
    //     numero: string | null;
    //     existe: boolean;
    //     persona: string | any;
    //     declaracion: string | any;
    //   }> {
    //     // Buscar en DB
    //     let res = await this.datosPersonalesModel.findOne({
    //       "documentoIdentidad.numero": ci,
    //     }).exec();

    //     //  Si no está, consultar API y hacer upsert
    //     if (!res) {
    //       try {
    //         const response = await this.httpService.axiosRef.get(
    //           `${process.env.SERVICE_API_PERSONA}/${ci}`,
    //           {
    //             headers: { Authorization: `Bearer ${process.env.SERVICE_API_PERSONA_TOKEN}` },
    //           }
    //         );

    //         await this.upsertDeclaracion({
    //           datosPersonales: {
    //             documentoIdentidad: {
    //               tipo: response.data.data.tipo_documento,
    //               numero: response.data.data.ci,
    //               expedido: response.data.data.expedido,
    //               id_api: response.data.data.id,
    //             },
    //             celular: response.data.data.celular,
    //             correoElectronico: response.data.data.email,
    //             fechaNacimiento: response.data.data.fecha_nacimiento,
    //             materno: response.data.data.materno,
    //             paterno: response.data.data.paterno,
    //             nombres: response.data.data.nombre,
    //             direccion: response.data.data.direccion,
    //             apellidoCasada: response.data.data.apellido_casada,
    //             telefonoDomicilio: response.data.data.telefono,
    //           },
    //           actividadDocente: [],
    //           actividadExtraUniversitaria: [],
    //           actividadAdministrativa: [],
    //           profesionalJubilado: [],
    //           otraInformacion: [],
    //           compatibilidadSumatoria: {},
    //           datosFormulario: {},
    //         });

    //         res = await this.datosPersonalesModel.findOne({
    //           "documentoIdentidad.numero": ci,
    //         }).exec();

    //         if (!res) {
    //           // Si sigue sin existir, lanzar NotFound
    //           throw new NotFoundException(`No se pudo crear la persona con CI ${ci}`);
    //         }

    //       } catch (error) {
    //         throw new NotFoundException(`No se encontró la persona con CI ${ci}`);
    //       }
    //     }

    //     // Buscar la declaración
    //     const declaracion = await this.declaracionModel
    //       .findOne({ datosPersonales: res._id })
    //       .sort({ _id: -1 })
    //       .populate({ path: 'datosPersonales', select: '-__v -_id' })
    //       .exec();

    //     //  Retornar resultado
    //     return {
    //       numero: res.celular ? this.maskPhone(res.celular) : null,
    //       existe: true,
    //       persona: res._id || null,
    //       declaracion: declaracion?._id || null,
    //     };
    //   }

    //   // todo: generar JWT
    //   async generateJwt(scope: string) {
    //     return this.jwtService.sign(
    //       {
    //         data: {
    //           dominio_origen: process.env.HOST_API, scope
    //         },
    //       },
    //       {
    //         jwtid: randomBytes(16).toString('base64'),
    //         expiresIn: '10m',
    //       },
    //     );
    //   }

    //   // todo: VERIFICAR SI EL NÚMERO YA TIENE OTP VIGENTE
    //   async soporteCelularCorreo(createOtpDto: OtpSoporteDto): Promise<boolean> {
    //     const res = await this.datosPersonalesModel.findOne({
    //       "documentoIdentidad.numero": createOtpDto.persona_ci,
    //     }).exec();
    //     if (!res) {
    //       throw new NotFoundException(`No se encontró la persona con el Ci:  ${createOtpDto.persona_ci}.`);
    //     }
    //     let updateData: any;
    //     let mensaje: string;

    //     if (createOtpDto.celular) {
    //       updateData = { celular: createOtpDto.celular };
    //       mensaje = `La Dirección de *Posgrado UPEA* le informa que su número de contacto ha sido actualizado correctamente, pasando de ${res.celular} a ${createOtpDto.celular}.`;
    //     }
    //     else {
    //       updateData = { correoElectronico: createOtpDto.correo };
    //       mensaje = `La Dirección de *Posgrado UPEA* le informa que su correo electrónico ha sido actualizado correctamente, pasando de ${res.correoElectronico} a ${createOtpDto.correo}.`;
    //     }
    //     //! todo         
    //     await this.datosPersonalesModel.updateOne(
    //       { '_id': res._id },
    //       { $set: updateData }
    //     );
    //     await this.httpService.axiosRef.post(`${process.env.SERVICE_WHAT}/enviar-mensaje`, {
    //       sesion: String(process.env.SESSION_NAME),
    //       numeroDestino: createOtpDto.celular || res.celular,
    //       mensaje: mensaje
    //     });


    //     return true;
    //   }

    private maskPhone(phone: string): string {
        if (!phone || phone.length < 4) return phone;
        const first = phone[0];
        const second = phone[1];
        const last = phone.slice(-2);
        return first + second + '****' + last;
    }

    // async findAll(paginationDTO: PaginationDto): Promise<{ declaracion: DeclaracionJurada[]; totalPages: number }> {
    //   const { limit = 10, offset = 1 } = paginationDTO;
    //   const declaracion = await this.declaracionModel.find()
    //     .populate({ path: "datosPersonales", select: "-__v -_id", })
    //     .sort({ _id: -1 })
    //     .skip((offset - 1) * limit)
    //     .limit(limit).exec();
    //   const count = await this.declaracionModel.countDocuments().exec();
    //   const totalPages = Math.ceil(count / limit);
    //   return { declaracion, totalPages };
    // }

    async enviaOtpWhatsapp(createOtpDto: CreateOtpDto) {
        const step = Number(process.env.TIME_OTP) || 30; // duración en segundos
        const minutos = Math.ceil(step / 60);
        const otp = await this.verificaNumero(createOtpDto.celular, createOtpDto.persona);
        await this.httpService.axiosRef.post(`${process.env.SERVICE_WHAT}/enviar-mensaje`, {
            sesion: String(process.env.SESSION_NAME),
            numeroDestino: createOtpDto.celular,
            // mensaje: `Tu código para verificar es: ${otp} Tiene una duración de ${step} segundos.`,
            mensaje: `🎓La Dirección de *Posgrado UPEA* le informa

            Estimado/a usuario/a,

            Su código de verificación es: *${otp}*

            Este código tiene una vigencia de *${minutos} ${minutos === 1 ? 'minuto' : 'minutos'}*.
            Por razones de seguridad, no comparta este código con terceros.`

        });
        const serverTime = Date.now();
        const expiresAt = serverTime + step * 1000;
        return {
            mensaje: `OTP enviado correctamente al número ${createOtpDto.celular}`,
            otpInfo: {
                duracionSegundos: step,            // duración en segundos
                expiracionTimestamp: expiresAt, // timestamp en ms
                expiracionLegible: new Date(expiresAt).toLocaleTimeString('es-BO'), // hora legible en español
            }
        }
    }

    //   ///nuevG
    //   async findAll(paginationDTO: PaginationDto): Promise<{ declaracion: DeclaracionJurada[]; totalPages: number }> {
    //     const { limit = 10, offset = 1 } = paginationDTO;

    //     // FILTRO AGREGADO: Solo traer declaraciones con datosPersonales válidos
    //     const declaracion = await this.declaracionModel.find({
    //       datosPersonales: { $ne: null } // No sea null
    //     })
    //       .populate({
    //         path: "datosPersonales",
    //         select: "-__v -_id",
    //         match: {
    //           nombres: { $exists: true, $ne: null } // Asegurar que tenga nombres
    //         }
    //       })
    //       .sort({ _id: -1 })
    //       .skip((offset - 1) * limit)
    //       .limit(limit)
    //       .exec();

    //     //  FILTRAR después del populate (por si populate devuelve null)
    //     const declaracionesFiltradas = declaracion.filter(d => d.datosPersonales !== null);

    //     //  CONTAR solo documentos válidos
    //     const count = await this.declaracionModel.countDocuments({
    //       datosPersonales: { $ne: null }
    //     }).exec();

    //     const totalPages = Math.ceil(count / limit);

    //     return {
    //       declaracion: declaracionesFiltradas,
    //       totalPages
    //     };
    //   }

    //   async findAllPersonas(paginationDTO: PaginationDto): Promise<{ personas: DatosPersonales[]; totalPages: number }> {
    //     const { limit = 10, offset = 1 } = paginationDTO;
    //     const personas = await this.datosPersonalesModel.find({}, { __v: false })
    //       .sort({ _id: -1 })
    //       .skip((offset - 1) * limit)
    //       .limit(limit).exec();
    //     const count = await this.datosPersonalesModel.countDocuments().exec();
    //     const totalPages = Math.ceil(count / limit);
    //     // if (personas.length === 0) {
    //     //   throw new NotAcceptableException({
    //     //     status: HttpStatus.NOT_FOUND,
    //     //     message: 'No se pudo encontrar usuarios.'
    //     //   });
    //     // }
    //     return { personas, totalPages };
    //   }

    //   async findAllExpedido(expedido: string): Promise<DatosPersonales[]> {
    //     // Busca declaraciones juradas donde 'expedido' coincida exactamente (sin importar mayúsculas/minúsculas).
    //     // Usa regex con ^ y $ para coincidencia exacta y 'i' para case-insensitive.
    //     const declaracion = await this.datosPersonalesModel.find(
    //       {
    //         'documentoIdentidad.expedido': {
    //           $regex: new RegExp(`^${expedido.trim().toUpperCase()}$`, 'i')
    //         },
    //       },
    //       {
    //         __v: 0
    //       }
    //     )
    //       .exec();
    //     if (!declaracion) {
    //       throw new BadRequestException({
    //         status: HttpStatus.BAD_REQUEST,
    //         message: 'No se pudo encontrar la declaración jurada.'
    //       });
    //     }
    //     return declaracion;
    //   }

    //   async findPersona(parametro: string): Promise<DatosPersonales> {
    //     // Busca declaraciones juradas donde 'parametro' coincida exactamente (sin importar mayúsculas/minúsculas).
    //     // Usa regex con ^ y $ para coincidencia exacta y 'i' para case-insensitive.
    //     const declaracion = await this.datosPersonalesModel.findOne({
    //       $or: [
    //         {
    //           // Busca coincidencia exacta en número de documento (CI)
    //           // ^ y $ aseguran que toda la cadena coincida exactamente
    //           // flag 'i' hace la búsqueda insensible a mayúsculas/minúsculas
    //           'documentoIdentidad.numero': new RegExp(`^${parametro.trim().toUpperCase()}$`, 'i')
    //         },
    //         {
    //           // Busca que el parámetro aparezca en cualquier parte del nombre (LIKE)
    //           // Sin ^ ni $ para permitir coincidencia parcial
    //           // flag 'i' insensible a mayúsculas/minúsculas
    //           'nombres': new RegExp(parametro.trim(), 'i')
    //         },
    //         {
    //           // Busca coincidencia al inicio del apellido paterno
    //           // ^ asegura que la cadena comience con el parámetro
    //           // Sin $ permite que haya más texto después
    //           // flag 'i' insensible a mayúsculas/minúsculas
    //           'paterno': new RegExp(`^${parametro.trim().toUpperCase()}`, 'i')
    //         },
    //         {
    //           // Busca coincidencia exacta en apellido materno
    //           // ^ y $ aseguran que toda la cadena coincida exactamente
    //           // flag 'i' insensible a mayúsculas/minúsculas
    //           'materno': new RegExp(`^${parametro.trim().toUpperCase()}$`, 'i')
    //         },
    //         {
    //           // Busca coincidencia exacta en apellido de casada
    //           // ^ y $ aseguran que toda la cadena coincida exactamente
    //           // flag 'i' insensible a mayúsculas/minúsculas
    //           'apellidoCasada': new RegExp(`^${parametro.trim().toUpperCase()}$`, 'i')
    //         },
    //       ]
    //     }, {
    //       __v: 0
    //     })
    //       .exec();
    //     if (!declaracion) {
    //       throw new BadRequestException({
    //         status: HttpStatus.BAD_REQUEST,
    //         message: 'No se pudo encontrar la persona.'
    //       });
    //     }
    //     return declaracion;
    //   }

    //   async findOneCiFechas(id: string): Promise<DeclaracionJurada> {
    //     const hoy = new Date();

    //     // 1️⃣ Obtener el ID de DatosPersonales
    //     const datosPersonales = await this.datosPersonalesModel
    //       .findOne({ 'documentoIdentidad.numero': id })
    //       .select('_id')
    //       .exec();

    //     if (!datosPersonales) {
    //       throw new BadRequestException({
    //         status: HttpStatus.BAD_REQUEST,
    //         message: 'No se encontró la persona con ese número de documento.',
    //       });
    //     }

    //     // 2️⃣ Obtener la última declaración registrada
    //     const declaracion = await this.declaracionModel
    //       .findOne({ datosPersonales: datosPersonales._id })
    //       .sort({ fechaRegistro: -1 })
    //       .populate({ path: 'datosPersonales', select: '-__v -_id' })
    //       .lean()
    //       .exec();

    //     if (!declaracion) {
    //       throw new BadRequestException({
    //         status: HttpStatus.BAD_REQUEST,
    //         message: 'No se pudo encontrar la declaración jurada.',
    //       });
    //     }

    //     // 3️⃣ Filtrar subdocumentos por fechaFin
    //     const filtrarVigentes = (arr?: any[]) =>
    //       arr?.filter(item => !item.fechaFin || new Date(item.fechaFin) >= hoy) || [];

    //     return {
    //       ...declaracion,
    //       actividadDocente: filtrarVigentes(declaracion.actividadDocente),
    //       actividadAdministrativa: filtrarVigentes(declaracion.actividadAdministrativa),
    //       actividadExtraUniversitaria: filtrarVigentes(declaracion.actividadExtraUniversitaria),
    //       profesionalJubilado: filtrarVigentes(declaracion.profesionalJubilado),
    //       otraInformacion: filtrarVigentes(declaracion.otraInformacion),
    //     };
    //   }

    //   async findOne(id: string): Promise<DeclaracionJurada> {
    //     const declaracion = await this.declaracionModel.findOne({ _id: id })
    //       .populate({ path: "datosPersonales", select: "-__v -_id" })
    //       .exec();
    //     if (!declaracion) {
    //       throw new BadRequestException({
    //         status: HttpStatus.BAD_REQUEST,
    //         message: 'No se pudo encontrar la declaración jurada.'
    //       });
    //     }
    //     return declaracion;
    //   }

    //   async findOneDeclaracion(ci: string): Promise<DeclaracionJurada> {
    //     const persona = await this.datosPersonalesModel.findOne({
    //       'documentoIdentidad.numero': ci.trim()
    //     }).exec();

    //     if (!persona) {
    //       throw new NotFoundException({
    //         status: HttpStatus.NOT_FOUND,
    //         message: 'No se encontró la persona con ese CI.'
    //       });
    //     }
    //     const declaracion = await this.declaracionModel
    //       .findOne({ datosPersonales: persona._id })
    //       .sort({ _id: -1 })
    //       .populate({ path: 'datosPersonales', select: '-__v -_id' })
    //       .exec();

    //     if (!declaracion) {
    //       throw new NotFoundException({
    //         status: HttpStatus.NOT_FOUND,
    //         message: `No se encontró la declaración jurada con el numero: ${ci}.`
    //       });
    //     }

    //     return declaracion;
    //   }


    //   async findOnePersona(id: string): Promise<DatosPersonales> {
    //     const declaracion = await this.datosPersonalesModel.findOne(
    //       { _id: id },
    //       {
    //         datosPersonales: true,
    //         __v: false,
    //       }
    //     )
    //       .exec();
    //     if (!declaracion) {
    //       throw new BadRequestException({
    //         status: HttpStatus.BAD_REQUEST,
    //         message: 'No se pudo encontrar la persona.'
    //       });
    //     }
    //     return declaracion;
    //   }

    //   async update(id: string, updateDeclaracionJuradaDto: UpdateDeclaracionJuradaDto): Promise<DeclaracionJurada> {
    //     updateDeclaracionJuradaDto.compatibilidadSumatoria = this.calcularCompatibilidadSumatoria(updateDeclaracionJuradaDto);
    //     // buscar si existe la declaración
    //     const declaracionExistente = await this.declaracionModel.findById(id).exec();
    //     if (!declaracionExistente) {
    //       throw new BadRequestException({
    //         status: HttpStatus.BAD_REQUEST,
    //         message: 'No se pudo encontrar la declaración jurada.'
    //       });
    //     }

    //     // referencia del id de datos personales
    //     let datosPersonalesId: mongoose.Types.ObjectId | string =
    //       (declaracionExistente.datosPersonales && (declaracionExistente.datosPersonales as any)._id)
    //         ? (declaracionExistente.datosPersonales as any)._id
    //         : declaracionExistente.datosPersonales;

    //     // si el DTO trae datosPersonales, los actualizamos
    //     if (updateDeclaracionJuradaDto.datosPersonales) {
    //       const datosPersonales = await this.datosPersonalesModel.findOneAndUpdate(
    //         { 'documentoIdentidad.numero': updateDeclaracionJuradaDto.datosPersonales.documentoIdentidad.numero },
    //         updateDeclaracionJuradaDto.datosPersonales,
    //         { new: true, upsert: true, setDefaultsOnInsert: true }
    //       );

    //       if (!datosPersonales) {
    //         throw new BadRequestException({
    //           status: HttpStatus.BAD_REQUEST,
    //           message: 'No se pudo actualizar los datos personales.'
    //         });
    //       }

    //       datosPersonalesId = datosPersonales._id as mongoose.Types.ObjectId;
    //     }

    //     // actualizar la declaración jurada
    //     const declaracion = await this.declaracionModel.findByIdAndUpdate(
    //       id,
    //       {
    //         $set: {
    //           ...updateDeclaracionJuradaDto,
    //           datosPersonales: datosPersonalesId,
    //         }
    //       },
    //       { new: true }
    //     ).populate({ path: "datosPersonales", select: "-__v -_id" });

    //     if (!declaracion) {
    //       throw new BadRequestException({
    //         status: HttpStatus.BAD_REQUEST,
    //         message: 'No se pudo actualizar la declaración jurada.'
    //       });
    //     }

    //     return declaracion;
    //   }

    //   async remove(id: string) {
    //     const declaracion = await this.declaracionModel.findOneAndDelete({ _id: id })
    //       .populate({ path: "datosPersonales", select: "-__v -_id" })
    //       .exec();
    //     if (!declaracion) {
    //       throw new BadRequestException({
    //         status: HttpStatus.BAD_REQUEST,
    //         message: 'No se pudo encontrar la declaración jurada.'
    //       });
    //     }
    //     return declaracion;
    //   }

    async formularioById(id: string): Promise<FormularioPdf> {
        const declaracion = await this.declaracionJuradaRepository.obtenerFormularioPdf(id);
        if (!declaracion) {
            throw new NotFoundException(`No existe una declaración jurada con el ID ${id}`);
        }
        return declaracion;
    }

    // reporte
    async pdfFormularioById(id: string) {
        const declaracion = await this.formularioById(id);
        const docDefinition = declaracionByIDPDF(declaracion);
        const pdfDoc = this.printerService.createdPdf(docDefinition);
        return pdfDoc;
    }



    // private calcularCompatibilidadSumatoria(dto: CreateDeclaracionJuradaDto | UpdateDeclaracionJuradaDto) {
    //     const { datosFormulario = { remuneracionSector: 20000 } } = dto;
    //     let sumatoria = 0;
    //     let sw = true;
    //     sumatoria += dto.actividadDocente?.reduce(
    //         (acc, act) => acc + ((act.totalGanadoBs || 0)), 0
    //     ) || 0;

    //     sumatoria += dto.actividadExtraUniversitaria?.reduce(
    //         (acc, act) => acc + ((act.totalGanado || 0)), 0
    //     ) || 0;

    //     sumatoria += dto.actividadAdministrativa?.reduce(
    //         (acc, act) => acc + ((act.totalGanado || 0)), 0
    //     ) || 0;

    //     sumatoria += dto.profesionalJubilado?.reduce(
    //         (acc, act) => acc + ((act.montoTitular || 0)), 0
    //     ) || 0;


    //     dto.actividadDocente?.forEach(act => {
    //         if (act.cargaHoraria != this.calcularTotalHoras(act.horarios || [])) sw = false;
    //     });
    //     dto.actividadExtraUniversitaria?.forEach(act => {
    //         if (act.cargaHoraria != this.calcularTotalHoras(act.horarios || [])) sw = false;
    //     });
    //     dto.actividadAdministrativa?.forEach(act => {
    //         if (act.cargaHoraria != this.calcularTotalHoras(act.horarios || [])) sw = false;
    //     });

    //     const horariosAD = dto.actividadDocente?.flatMap(a => a.horarios || []) || [];
    //     const horariosAE = dto.actividadExtraUniversitaria?.flatMap(a => a.horarios || []) || [];
    //     const horariosAA = dto.actividadAdministrativa?.flatMap(a => a.horarios || []) || [];
    //     console.log({ horariosAD, horariosAE, horariosAA });
    //     // TODO: HAY QUE AVERIGUAR COMO FUNCIONA LA LOGICA DE LA COMPATIBILIDAD SALARIAL.
    //     const sinChoques = this.validarHorarios(horariosAD, horariosAA);
    //     const compatHorario = sinChoques ? "NO TENER COLISIÓN DE HORARIOS " : "TENER COLISIÓN DE HORARIOS";
    //     const compatCarga = sw ? "NO SUPERO EL TIEMPO COMPLETO Y MEDIO ESTABLECIDO" : "SÍ SUPERO EL TIEMPO COMPLETO Y MEDIO ESTABLECIDO";
    //     const remuneracionSector = datosFormulario?.remuneracionSector ?? 0;
    //     console.log({ sumatoria, remuneracionSector });
    //     const compatSalarial = sumatoria < remuneracionSector ? "NO SUPERO LA REMUNERACIÓN MAXIMA EN EL SECTOR PUBLICO VIGENTE" : "SÍ SUPERO LA REMUNERACIÓN MAXIMA EN EL SECTOR PUBLICO VIGENTE";
    //     return {
    //         compatibilidadHorario: compatHorario,
    //         compatibilidadCargaHorario: compatCarga,
    //         compatibilidadSalarial: compatSalarial,
    //         sumatoriaTotal: sumatoria
    //     };
    // }

    // private calcularTotalHoras = (horarios: { inicio?: string; fin?: string; }[]): number => {
    //     const convertirHoraAMinutos = (hora?: string): number => {
    //         if (!hora) return 0;
    //         const [hh, mm] = hora.split(":").map(Number);
    //         return hh * 60 + mm;
    //     };

    //     const totalMinutos = horarios.reduce((acumulador, horario) => {
    //         if (horario.inicio && horario.fin) {
    //             const inicio = convertirHoraAMinutos(horario.inicio);
    //             const fin = convertirHoraAMinutos(horario.fin);
    //             return acumulador + (fin - inicio);
    //         }
    //         return acumulador;
    //     }, 0);

    //     const totalHoras = totalMinutos / 60; // Convertir a horas
    //     return totalHoras; // devuelve número en horas
    // };

    // //  Verifica colisiones de horarios en múltiples listas
    // private validarHorarios(...listas: HorariosDto[][]): boolean {
    //     const convertirHoraAMinutos = (hora?: string): number => {
    //         if (!hora) return 0;
    //         const [hh, mm] = hora.split(":").map(Number);
    //         return hh * 60 + mm;
    //     };

    //     const todosLosHorarios = listas.flat();
    //     const horariosPorDia: Record<string, { inicio: number; fin: number }[]> = {};

    //     for (const h of todosLosHorarios) {
    //         if (!h.dia || !h.inicio || !h.fin) continue;

    //         const inicio = convertirHoraAMinutos(h.inicio);
    //         const fin = convertirHoraAMinutos(h.fin);

    //         if (!horariosPorDia[h.dia]) {
    //             horariosPorDia[h.dia] = [];
    //         }

    //         // Revisamos si choca con un horario existente en ese día
    //         for (const rango of horariosPorDia[h.dia]) {
    //             const hayChoque = inicio < rango.fin && fin > rango.inicio;
    //             if (hayChoque) {
    //                 return false; // choque encontrado
    //             }
    //         }

    //         horariosPorDia[h.dia].push({ inicio, fin });
    //     }

    //     return true; // sin choques
    // }

    async verificaNumero(numero: string, persona: string): Promise<string> {
        const res = await this.declaracionJuradaRepository.findPersona(persona);
        if (res?.celular !== numero) {
            throw new BadRequestException('El número de celular no coincide con el registrado.');
        }
        return this.generaOtp();
    }

    // aquí generamos un OTP temporal 
    generaOtp(): speakeasy.TotpOptions {
        const token = speakeasy.totp({
            secret: process.env.OTP_SECRET || 'default-secret', // clave base32
            encoding: 'base32',
            step: process.env.TIME_OTP || 30, // tiempo en segundos
        });

        return token;
    }

    // validar el OTP que el usuario manda
    verificaOtp(userToken: string): boolean {
        const verified = speakeasy.totp.verify({
            secret: process.env.OTP_SECRET || 'default-secret',
            encoding: 'base32',
            token: userToken,
            step: process.env.TIME_OTP || 30,
            window: process.env.OTP_WINDOW || 1, // permite +-30s de tolerancia
        });

        if (!verified) throw new UnauthorizedException('Código OTP inválido o expirado');
        return verified;
    }

}
