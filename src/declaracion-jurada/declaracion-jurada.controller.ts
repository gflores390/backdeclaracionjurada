import { Controller, Get, Post, Body, Param, Res, HttpException } from '@nestjs/common';
import { DeclaracionJuradaService } from './declaracion-jurada.service';
import { SuccessResponse } from 'src/common/interfaces/CustomResponse.interface';
import { ResponseUtils } from 'src/common/utils/Response.utils';
import { CreateFormularioDto } from './dto/create-declaracion-jurada.dto';
import type { Response } from 'express';
import { ActividadDocente, FormularioInterface } from 'src/reports/declaracion-jurada.interface';

@Controller('declaracion-jurada')
export class DeclaracionJuradaController {
    constructor(
        private readonly declaracionJuradaService: DeclaracionJuradaService,
    ) { }

    @Post()
    async create(
        @Body() createFormularioDto: CreateFormularioDto
    ): Promise<SuccessResponse<{ idFormulario: string, numeroDeclaracion: number }>> {
        try {
            const result = await this.declaracionJuradaService.crearFormulario(createFormularioDto);
            return ResponseUtils.success(result, 'Formulario de declaración jurada creado con éxito');
        } catch (error: unknown) {
            const { statusCode, response } = ResponseUtils.fromError(
                error,
                'Error al crear el formulario de declaración jurada'
            );
            throw new HttpException(response, statusCode);
        }
    }

    @Get('reporte/json/:id')
    async declaracionJuradaById(@Param('id') id: string): Promise<SuccessResponse<FormularioInterface>> {
        try {
            const pdf = await this.declaracionJuradaService.formularioById(id);
            return ResponseUtils.success(pdf, 'Reporte generado con éxito');
        } catch (error: unknown) {
            const { statusCode, response } = ResponseUtils.fromError(
                error,
                'Error al generar el reporte de declaración jurada'
            );
            throw new HttpException(response, statusCode);
        }
    }

    @Get('formularios/:ci/:gestion/:mes')
    async formularios(
        @Param('ci') ci: string,
        @Param('gestion') gestion: number,
        @Param('mes') mes: string
    ): Promise<SuccessResponse<FormularioInterface[]>> {
        try {
            const pdf = await this.declaracionJuradaService.formulariosCiGestionMes(ci, gestion, mes);
            return ResponseUtils.success(pdf, 'Formularios obtenidos con éxito');
        } catch (error: unknown) {
            const { statusCode, response } = ResponseUtils.fromError(
                error,
                'Error al generar el reporte de declaración jurada'
            );
            throw new HttpException(response, statusCode);
        }
    }
    // reporte
    @Get('reporte/:id')
    async pdfDeclaracionById(@Res() response: Response, @Param('id') id: string) {
        try {
            const pdfDoc = await this.declaracionJuradaService.pdfFormularioById(id);
            response.setHeader('Content-Type', 'application/pdf');
            pdfDoc.info.Title = 'Declaración Jurada';
            pdfDoc.pipe(response);
            pdfDoc.end();
        } catch (error: unknown) {
            const { statusCode, response } = ResponseUtils.fromError(
                error,
                `Error al generar el reporte de declaración jurada ${id}`
            );
            throw new HttpException(response, statusCode);
        }
    }
}
