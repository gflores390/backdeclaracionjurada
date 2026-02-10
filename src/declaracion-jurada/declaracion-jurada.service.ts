import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException, UnprocessableEntityException } from '@nestjs/common';
import { PrinterService } from 'src/printer/printer.service';
import { HttpService } from '@nestjs/axios';
import { JwtService } from '@nestjs/jwt';
import { DeclaracionJuradaRepository } from './declaracion-jurada.repository';
import { CreateFormularioDto, EstadoFormulario } from './dto/create-declaracion-jurada.dto';
import { CreateOtpDto, OtpSoporteDto } from './dto/create-otp.dto';
import { OtpInterface } from './interfaces/otp.interfaz';
import { DataSource } from 'typeorm';
import { redis } from 'src/redis/redis.client';
import { FormularioInterface } from 'src/reports/declaracion-jurada.interface';
import { declaracionByIDPDF } from 'src/reports';
import { getDeclaracionJuradaByPdfBefore } from 'src/reports/declaracion-jurada.reporte.before';
import { DeclaracionHelper } from 'src/helpers/fecha-validacion-formulario';
import { randomBytes, randomInt } from 'crypto';
import { stringify } from 'querystring';
import { PersonaFormulario } from './interfaces/persona-declaracion.interface';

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

    async crearFormulario(dto: CreateFormularioDto): Promise<{ uuidFormulario: string }> {
        this.validarMesYGestion(dto.mesDeclaracion, dto.idGestion);
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const nroCorrelativo = await this.declaracionJuradaRepository.obtenerCorrelativoFormulario(dto.idGestion, queryRunner);
            dto.numeroDeclaracion = nroCorrelativo.nroDeclaracion;
            const result = await this.declaracionJuradaRepository.crearFormulario(dto, queryRunner);
            await queryRunner.commitTransaction();
            return result;
        } catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }


    async updateEstadoFormulario(idFormulario: string, nuevoEstado: string): Promise<void> {
        const formulario = await this.declaracionJuradaRepository.existeFormulario(idFormulario);
        if (!formulario.existe)
            throw new NotFoundException(`Formulario con ID: ${idFormulario} no encontrado.`);

        if (formulario.existe === nuevoEstado)
            throw new ConflictException(`El formulario ya se encuentra en ese estado ${nuevoEstado}.`);

        if (EstadoFormulario.ANULADO === nuevoEstado)
            throw new UnprocessableEntityException(`Un formulario ${EstadoFormulario.ANULADO} no puede cambiar de estado.`);
        await this.declaracionJuradaRepository.updateEstadoFormulario(idFormulario, nuevoEstado);
    }

    private async existeCiPersona(ci: string): Promise<PersonaFormulario> {
        const personaFormulario = await this.declaracionJuradaRepository.PersonaCiformulario(ci);
        if (!personaFormulario) {
            throw new NotFoundException(`No se encontró la persona con el Ci: ${ci}.`);
        }
        return personaFormulario;
    }

    private makeDateFechaDeclaracion(
        mesDeclaracion: string,
        anio: number,
        dia: number = 15
    ): Date {
        const mes = DeclaracionHelper.meses[mesDeclaracion?.toUpperCase()];
        if (mes === undefined) {
            throw new Error(`Mes de declaración inválido: ${mesDeclaracion}`);
        }
        return new Date(anio, mes, dia);
    }

    async existePersonaCarnet(ci: string): Promise<{ declaracion: FormularioInterface | null; persona: PersonaFormulario | null }> {
        const personaFormulario = await this.existeCiPersona(ci);
        const declaracion = personaFormulario.declaracionJurada;
        if (!declaracion?.idFormularioDeclaracionJurada)
            return { declaracion: null, persona: personaFormulario };

        const anio = 2000 + declaracion?.idGestion!;
        const fechaDeclaracion = this.makeDateFechaDeclaracion(declaracion?.mesDeclaracion!, anio);
        console.log('Fecha de declaración calculada:', anio, declaracion?.mesDeclaracion!);
        const id = declaracion.idFormularioDeclaracionJurada;
        const docente = await this.declaracionJuradaRepository.actividadDocenteFormularioId(id, fechaDeclaracion);
        const administrativa = await this.declaracionJuradaRepository.actividadAdministrativaFormularioId(id, fechaDeclaracion);
        const extrauniversitaria = await this.declaracionJuradaRepository.actividadExtraFormularioId(id, fechaDeclaracion);
        const jubilado = await this.declaracionJuradaRepository.profesionalJubiladoFormularioId(id);
        console.log(JSON.stringify({ docente: docente }));
        const formularioRecuperado: FormularioInterface = {
            numeroDeclaracion: declaracion.numeroDeclaracion!,
            mesDeclaracion: declaracion.mesDeclaracion!,
            idGestion: declaracion.idGestion!,
            persona: personaFormulario!,
            sumatoriaTotal: declaracion.sumatoriaTotal!,
            fechaDeclaracion: declaracion.fechaDeclaracion!,
            estado: declaracion.estado!,
            actividadesDocentes: docente.actividadDocente ?? [],
            actividadesAdministrativa: administrativa.actividadAdministrativa ?? [],
            actividadesExtra: extrauniversitaria.actividadExtra ?? [],
            profesionalesJubilados: jubilado.profesionalJubilado ?? [],
        }

        return { declaracion: formularioRecuperado, persona: null };
    }

    // todo: en observacion
    // async existeCarnet(ci: string)
    //     : Promise<{ declaracion: FormularioInterface | false }> {
    //     const personaFormulario = await this.declaracionJuradaRepository.formularioPersonaCi(ci);
    //     if (!personaFormulario?.formulario)
    //         throw new NotFoundException(`No se encontró la persona con el Ci: ${ci}.`);
    //     const form = personaFormulario.formulario;
    //     const id = form.idFormularioDeclaracionJurada;
    //     if (!id) {
    //         throw new NotFoundException('No se encontró un formulario asociado a la persona con CI: ' + ci);
    //     }
    //     const docente = await this.declaracionJuradaRepository.actividadDocenteFormularioId(id);
    //     const administrativa = await this.declaracionJuradaRepository.actividadAdministrativaFormularioId(id);
    //     const extrauniversitaria = await this.declaracionJuradaRepository.actividadExtraFormularioId(id);
    //     const jubilado = await this.declaracionJuradaRepository.profesionalJubiladoFormularioId(id);
    //     console.log(JSON.stringify({ docente: docente }));
    //     const formularioRecuperado: FormularioInterface = {
    //         numeroDeclaracion: form.numeroDeclaracion,
    //         mesDeclaracion: form.mesDeclaracion,
    //         idGestion: form.idGestion,
    //         persona: form.persona,
    //         sumatoriaTotal: form.sumatoriaTotal,
    //         fechaDeclaracion: form.fechaDeclaracion,
    //         estado: form.estado,
    //         actividadesDocentes: docente.actividadDocente ?? [],
    //         actividadesAdministrativa: administrativa.actividadAdministrativa ?? [],
    //         actividadesExtra: extrauniversitaria.actividadExtra ?? [],
    //         profesionalesJubilados: jubilado.profesionalJubilado ?? [],
    //     }
    //     return { declaracion: formularioRecuperado };
    // }

    private maskPhone(phone: string): string {
        if (!phone || phone.length < 4) return phone;
        const first = phone[0];
        const second = phone[1];
        const last = phone.slice(-2);
        return first + second + '****' + last;
    }


    async enviaOtpWhatsapp(createOtpDto: CreateOtpDto): Promise<{ otp: OtpInterface }> {
        const step = Number(process.env.TIME_OTP) || 30; // duración en segundos
        const minutos = Math.ceil(step / 60);
        const otp = await this.verificaCelularPersona(createOtpDto.celular, createOtpDto.persona);
        const mensaje = `🎓La Dirección de *Posgrado UPEA* le informa
            Estimado/a usuario/a,
            Su código de verificación es: *${otp}*
            Este código tiene una vigencia de *${minutos} ${minutos === 1 ? 'minuto' : 'minutos'}*.
            Por razones de seguridad, no comparta este código con terceros.`;
        await this.enviaMensaje(createOtpDto.celular, mensaje);
        const serverTime = Date.now();
        const expiresAt = serverTime + step * 1000;
        return {
            otp: {
                celular: this.maskPhone(createOtpDto.celular),
                duracionSegundos: step,
                expiracionTimestamp: Math.floor(expiresAt / 1000),
                expiracionCadena: new Date(expiresAt).toLocaleString(),
            }
        };
    }

    private async enviaMensaje(celular: string, mensaje: string): Promise<void> {
        try {
            await this.httpService.axiosRef.post(`${process.env.SERVICE_WHAT}/enviar-mensaje`, {
                sesion: String(process.env.SESSION_NAME),
                numeroDestino: celular,
                mensaje: mensaje,
            });
        } catch (error) {
            throw new Error(`El servicio de WhatsApp (${process.env.SERVICE_WHAT}) no está disponible`);
        }
    }

    async formularioById(id: string): Promise<FormularioInterface> {
        const declaracion = await this.declaracionJuradaRepository.obtenerFormularioPdf(id);
        if (!declaracion) {
            throw new NotFoundException(`No existe una declaración jurada con el ID ${id}`);
        }
        return declaracion;
    }

    // reporte
    async pdfFormularioById(id: string) {
        const declaracion = await this.formularioById(id);
        const docDefinition = getDeclaracionJuradaByPdfBefore(declaracion);
        // const docDefinition = declaracionByIDPDF(declaracion);
        const pdfDoc = this.printerService.createdPdf(docDefinition);
        return pdfDoc;
    }

    // Lista todos los formularios de una persona por CI, gestión y mes
    async formulariosCiGestionMes(ci: string, idGestion: number, mes: string): Promise<FormularioInterface[]> {
        const formularios = await this.declaracionJuradaRepository.obtenerFormulariosCiGestionMes(ci, idGestion, mes);
        if (!formularios) {
            throw new NotFoundException(`No se encontraron formularios para el CI ${ci} en la gestión ${idGestion} y mes ${mes}`);
        }
        return formularios;
    }

    // Verificar número de celular y generar OTP
    async verificaCelularPersona(numeroPersona: string, personaCi: string): Promise<string> {
        const TTL_SEGUNDOS = Number(process.env.OTP_TTL_SEGUNDOS) || 180;
        const res = await this.declaracionJuradaRepository.personaCi(personaCi);
        if (!res) throw new NotFoundException('Persona no encontrada');
        if (res.celular !== numeroPersona) {
            throw new BadRequestException('El número de celular no coincide con el registrado.');
        }
        // Generar OTP
        const otp = randomInt(100000, 999999).toString();
        const key = `otp:${personaCi}`;
        const redisObj = { otp, intentos: 0 };
        await redis.set(key, JSON.stringify(redisObj), 'EX', TTL_SEGUNDOS);

        return otp;
    }

    // Validar OTP
    async verificaOtp(personaCi: string, userOtp: string): Promise<boolean> {
        const MAX_INTENTOS = Number(process.env.OTP_MAX_INTENTOS) || 3;
        const key = `otp:${personaCi}`;
        const storedRaw = await redis.get(key);
        if (!storedRaw) throw new UnauthorizedException('OTP expirado o inexistente');
        const stored = JSON.parse(storedRaw);
        if (stored.otp !== userOtp) {
            stored.intentos += 1;
            if (stored.intentos >= MAX_INTENTOS) {
                await redis.del(key);
                throw new UnauthorizedException(`OTP inválido. Superó los ${MAX_INTENTOS} intentos permitidos.`);
            }
            const ttl = await redis.ttl(key);
            await redis.set(key, JSON.stringify(stored), 'EX', ttl);
            throw new UnauthorizedException(`OTP inválido. Intento ${stored.intentos} de ${MAX_INTENTOS}.`);
        }
        // OTP correcto → eliminar
        await redis.del(key);
        return true;
    }

    private validarMesYGestion(mesDeclaracion: string, idGestion: number): void {
        const hoy = new Date();
        // Inicio del mes actual
        const inicioMesActual = new Date(
            hoy.getFullYear(),
            hoy.getMonth(),
            1
        );
        // Mes declarado
        const mes = DeclaracionHelper.meses[mesDeclaracion.toUpperCase()];
        if (mes === undefined) {
            throw new BadRequestException(
                `Mes declarado "${mesDeclaracion}" no es válido`
            );
        }
        // Año declarado (20XX)
        const anio = 2000 + idGestion;
        // Fecha declarada (primer día del mes)
        const fechaDeclarada = new Date(anio, mes, 1);
        // No permitir mes actual ni futuros
        if (fechaDeclarada >= inicioMesActual) {
            throw new BadRequestException(
                'No puede declarar el mes actual ni meses futuros'
            );
        }
    }
    // generar JWT
    async generateJwt(scope: string) {
        return this.jwtService.sign(
            {
                data: {
                    dominio_origen: process.env.HOST_API, scope
                },
            },
            {
                jwtid: randomBytes(16).toString('base64'),
                expiresIn: '10m',
            },
        );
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
}
