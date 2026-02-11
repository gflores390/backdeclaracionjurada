import { BadRequestException, ConflictException, Injectable, NotFoundException, UnprocessableEntityException } from '@nestjs/common';
import { PrinterService } from 'src/printer/printer.service';
import { JwtService } from '@nestjs/jwt';
import { DeclaracionJuradaRepository } from './declaracion-jurada.repository';
import { CreateFormularioDto, EstadoFormulario } from './dto/create-declaracion-jurada.dto';
import { DataSource } from 'typeorm';
import { ActividadAdministrativa, ActividadDocente, ActividadExtra, FormularioInterface, ProfesionalJubilado } from 'src/reports/declaracion-jurada.interface';
import { getDeclaracionJuradaByPdfBefore } from 'src/reports/declaracion-jurada.reporte.before';
import { randomBytes } from 'crypto';
import { Mes } from 'src/helpers/fecha-validacion-formulario';

@Injectable()
export class DeclaracionJuradaService {
    constructor(
        private readonly printerService: PrinterService,
        private readonly jwtService: JwtService,

        private readonly declaracionJuradaRepository: DeclaracionJuradaRepository,
        private readonly dataSource: DataSource,
    ) { }

    async crearFormulario(dto: CreateFormularioDto): Promise<{ idFormulario: string, numeroDeclaracion: number }> {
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

    async actividadDocenteFormularioFecha(mes: string, anio: number): Promise<ActividadDocente[]> {
        const docente = await this.declaracionJuradaRepository.actividadDocenteFormularioFecha(mes, anio);
        if (!docente)
            throw new NotFoundException(`No se encontraron actividades docentes.`);
        return docente;
    }

    async actividadExtraFormularioFecha(mes: string, anio: number): Promise<ActividadExtra[]> {
        const extra = await this.declaracionJuradaRepository.actividadExtraFormularioFecha(mes, anio);
        if (!extra)
            throw new NotFoundException(`No se encontraron actividades extrauniversitarias.`);
        return extra;

    }

    async actividadAdministrativaFormularioFecha(mes: string, anio: number): Promise<ActividadAdministrativa[]> {
        const administrativa = await this.declaracionJuradaRepository.actividadAdministrativaFormularioFecha(mes, anio);
        if (!administrativa)
            throw new NotFoundException(`No se encontraron actividades administrativas.`);
        return administrativa;
    }

    async profesionalJubiladoFormularioId(id: string): Promise<ProfesionalJubilado[]> {
        const profesionalesJubilados = await this.declaracionJuradaRepository.profesionalJubiladoFormularioId(id);
        if (!profesionalesJubilados)
            throw new NotFoundException(`No se encontraron profesionales jubilados.`);
        return profesionalesJubilados;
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

    private validarMesYGestion(mesDeclaracion: string, idGestion: number): void {
        const hoy = new Date();
        // Inicio del mes actual
        const inicioMesActual = new Date(
            hoy.getFullYear(),
            hoy.getMonth(),
            1
        );

        // Mes declarado (string → enum)
        const mesKey = mesDeclaracion.toUpperCase() as keyof typeof Mes;
        const mesNumero = Mes[mesKey];

        if (!mesNumero) {
            throw new BadRequestException(
                `Mes declarado "${mesDeclaracion}" no es válido`
            );
        }

        const anioCompleto = 2000 + idGestion;
        const fechaDeclarada = new Date(anioCompleto, mesNumero - 1, 1);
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

}
