import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus, Query, UseGuards, HttpException, HttpCode, NotFoundException } from '@nestjs/common';
import { DeclaracionJuradaService } from './declaracion-jurada.service';
import { UpdateDeclaracionJuradaDto } from './dto/update-declaracion-jurada.dto';
import { OtpInterface } from './interfaces/otp.interfaz';
import { SuccessResponse } from 'src/common/interfaces/CustomResponse.interface';
import { ResponseUtils } from 'src/common/utils/Response.utils';
import { CreateFormularioDto } from './dto/create-declaracion-jurada.dto';
import type { Response } from 'express';
import { ResponseStatus } from 'src/common/response';
import { CreateOtpDto, CheckOtpDto, OtpSoporteDto } from './dto/create-otp.dto';
import { AuthGuard } from '@nestjs/passport';
import { json } from 'stream/consumers';
import { FormularioInterface } from 'src/reports/declaracion-jurada.interface';



@Controller('declaracion-jurada')
export class DeclaracionJuradaController {
    constructor(
        private readonly declaracionJuradaService: DeclaracionJuradaService,
    ) { }

    // todo: ejemplo
    // @Post()
    // @HttpCode(HttpStatus.CREATED)
    // async create(@Body() createDeclaracionJuradaDto: string): Promise<SuccessResponse<{ saludo: string }>> {
    //     try {
    //         const saludo = await this.declaracionJuradaService.create(createDeclaracionJuradaDto);
    //         return ResponseUtils.success({ saludo: saludo.saludo }, 'Declaración jurada creada con éxito');
    //     } catch (error: unknown) {
    //         const { statusCode, response } = ResponseUtils.fromError(error, 'Error al verificar inscripción');
    //         throw new HttpException(response, statusCode);

    //     }
    // }

    // @Post()
    // async create(@Body() createFormularioDto: CreateFormularioDto) {
    //     console.log(JSON.stringify(createFormularioDto, null, 2));
    // }
    @Post()
    async create(
        @Body() createFormularioDto: CreateFormularioDto
    ): Promise<SuccessResponse<{ uuidFormulario: string }>> {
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

    @Get("persona/:ci/existe")
    async personaCarnetExiste(@Param('ci') ci: string) {
        try {
            const existe = await this.declaracionJuradaService.existePersonaCarnet(ci);
            const data = existe.declaracion ? (({ persona, ...decla }) => decla)(existe) : (({ declaracion, ...decla }) => decla)(existe);
            return ResponseUtils.success(data, `Verificación de existencia del carnet ${ci} realizada con éxito`);
        } catch (error: unknown) {
            const { statusCode, response } = ResponseUtils.fromError(
                error,
                `Error al verificar la existencia del carnet ${ci}`
            );
            throw new HttpException(response, statusCode);
        }
    }

    // todo: en observacion
    // @Get("existe/:ci")
    // async existeCarnet(@Param('ci') ci: string): Promise<SuccessResponse<{ declaracion: FormularioInterface | false }>> {
    //     try {
    //         const existe = await this.declaracionJuradaService.existeCarnet(ci);
    //         return ResponseUtils.success(existe, `Verificación de existencia del carnet ${ci} realizada con éxito`
    //         );
    //     } catch (error: unknown) {
    //         const { statusCode, response } = ResponseUtils.fromError(
    //             error,
    //             `Error al verificar la existencia del carnet ${ci}`
    //         );
    //         throw new HttpException(response, statusCode);
    //     }
    // }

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


    @Post('otp/enviar')
    async enviarOtp(@Body() createOtpDto: CreateOtpDto): Promise<SuccessResponse<{ otp: OtpInterface }>> {
        try {
            const otp = await this.declaracionJuradaService.enviaOtpWhatsapp(createOtpDto);
            return ResponseUtils.success(otp, `OTP enviado correctamente al número ${createOtpDto.celular}`);
        } catch (error: unknown) {
            const { statusCode, response } = ResponseUtils.fromError(
                error,
                `Error al enviar el OTP al número ${createOtpDto.celular}`
            );
            throw new HttpException(response, statusCode);
        }
    }

    @Post('otp/verificar')
    async verificarOtp(@Body() CheckOtpDto: CheckOtpDto): Promise<SuccessResponse<{ valido: boolean }>> {
        try {
            const valido = await this.declaracionJuradaService.verificaOtp(CheckOtpDto.persona_ci, CheckOtpDto.codigo);
            return ResponseUtils.success({ valido }, `OTP verificado correctamente, válido: ${valido}`);
        } catch (error: unknown) {
            const { statusCode, response } = ResponseUtils.fromError(
                error,
                `Error al verificar el OTP ${CheckOtpDto.codigo}`
            );
            throw new HttpException(response, statusCode);
        }
    }

    //   @Post('otp/soporte/generate-jwt')
    //   async generateJwt(@Res() res) {
    //     try {
    //       const token = await this.declaracionJuradaService.generateJwt(
    //         'otp-soporte-jwt'
    //       );
    //       return res.status(HttpStatus.OK).json({
    //         status: ResponseStatus.Success,
    //         statusCode: HttpStatus.OK,
    //         message: 'Token generado correctamente',
    //         data: { access_token: token }
    //       });
    //     } catch (error) {
    //       return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
    //         status: ResponseStatus.Error,
    //         statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
    //         message: error.message,
    //         error: error
    //       });
    //     }
    //   }

    //   // todo: 
    //   @UseGuards(AuthGuard('jwt'))
    //   @Post('otp/soporte/enviar')
    //   async soporteCelularCorreo(@Body() createOtpDto: OtpSoporteDto, @Res() res) {
    //     try {
    //       const otp = await this.declaracionJuradaService.soporteCelularCorreo(createOtpDto);
    //       return res.status(HttpStatus.OK).json({
    //         status: ResponseStatus.Success,
    //         statusCode: HttpStatus.OK,
    //         message: 'OTP enviado con éxito.',
    //       });
    //     } catch (error) {
    //       return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
    //         status: ResponseStatus.Error,
    //         statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
    //         message: error.message,
    //         error: error
    //       });
    //     }
    //   }

}
