import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus, Query, UseGuards, HttpException, HttpCode, NotFoundException } from '@nestjs/common';
import { DeclaracionJuradaService } from './declaracion-jurada.service';
import { UpdateDeclaracionJuradaDto } from './dto/update-declaracion-jurada.dto';
import { SuccessResponse } from 'src/common/interfaces/CustomResponse.interface';
import { ResponseUtils } from 'src/common/utils/Response.utils';
import { CreateFormularioDto } from './dto/create-declaracion-jurada.dto';
import type { Response } from 'express';
import { ResponseStatus } from 'src/common/response';
import { CreateOtpDto, CheckOtpDto, OtpSoporteDto } from './dto/create-otp.dto';
import { AuthGuard } from '@nestjs/passport';
import { json } from 'stream/consumers';
import { FormularioPdf } from 'src/reports/declaracion-jurada.interface';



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
    ): Promise<void> {
        try {
            await this.declaracionJuradaService.crearFormulario(createFormularioDto);
        } catch (error: unknown) {
            const { statusCode, response } = ResponseUtils.fromError(
                error,
                'Error al crear el formulario de declaración jurada'
            );
            throw new HttpException(response, statusCode);
        }
    }

    //   @Get("existe/:ci")
    //   async existeCarnet(@Param('ci') ci: string, @Res() res) {
    //     try {
    //       const existe = await this.declaracionJuradaService.existeCarnet(ci);
    //       return res.status(HttpStatus.OK).json(
    //         {
    //           status: ResponseStatus.Success,
    //           statusCode: HttpStatus.OK,
    //           message: `Verificación de existencia del carnet ${ci} realizada con éxito.`,
    //           data: existe
    //         }
    //       );
    //     } catch (error) {
    //       return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
    //         status: ResponseStatus.Error,
    //         statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
    //         message: error.message || 'Error al verificar la existencia del carnet.',
    //         error: error
    //       });
    //     }
    //   }

    //   @Get()
    //   async findAll(@Query() paginationDto: PaginationDto, @Res() res) {
    //     try {
    //       const declaracion = await this.declaracionJuradaService.findAll(paginationDto);
    //       return res.status(HttpStatus.OK).json({
    //         status: ResponseStatus.Success,
    //         statusCode: HttpStatus.OK,
    //         message: `Lista de declaraciones juradas obtenida con éxito.`,
    //         data: declaracion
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

    //   @Get('personas')
    //   async findAllPersonas(@Query() paginationDto: PaginationDto, @Res() res) {
    //     try {
    //       const declaracion = await this.declaracionJuradaService.findAllPersonas(paginationDto);
    //       return res.status(HttpStatus.OK).json({
    //         status: ResponseStatus.Success,
    //         statusCode: HttpStatus.OK,
    //         message: `Lista de personas obtenida con éxito.`,
    //         data: declaracion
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

    //   @Get('departamento/:expedido')
    //   async findAllExpedido(@Param('expedido') expedido: string, @Res() res) {
    //     try {
    //       const declaracion = await this.declaracionJuradaService.findAllExpedido(expedido);
    //       return res.status(HttpStatus.OK).json({
    //         status: ResponseStatus.Success,
    //         statusCode: HttpStatus.OK,
    //         message: `Lista obtenida con éxito.`,
    //         data: declaracion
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

    //   @Get('persona/:parametro')
    //   async findPersona(@Param('parametro') parametro: string, @Res() res) {
    //     try {
    //       const declaracion = await this.declaracionJuradaService.findOneDeclaracion(parametro);
    //       return res.status(HttpStatus.OK).json({
    //         status: ResponseStatus.Success,
    //         statusCode: HttpStatus.OK,
    //         message: `Lista obtenida con éxito.`,
    //         data: declaracion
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

    //   @Get(':id')
    //   async findOne(@Param('id') id: string, @Res() res) {
    //     try {
    //       const declaracion = await this.declaracionJuradaService.findOne(id);
    //       return res.status(HttpStatus.OK).json({
    //         status: ResponseStatus.Success,
    //         statusCode: HttpStatus.OK,
    //         message: `Lista obtenida con éxito.`,
    //         data: declaracion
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

    //   @Get('fechas/:id')
    //   async findOneCiFechas(@Param('id') id: string, @Res() res) {
    //     try {
    //       const declaracion = await this.declaracionJuradaService.findOneCiFechas(id);
    //       return res.status(HttpStatus.OK).json({
    //         status: ResponseStatus.Success,
    //         statusCode: HttpStatus.OK,
    //         message: `Lista obtenida con éxito.`,
    //         data: declaracion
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

    //   @Patch(':id')
    //   async update(@Param('id') id: string, @Body() updateDeclaracionJuradaDto: UpdateDeclaracionJuradaDto, @Res() res) {
    //     try {
    //       const declaracion = await this.declaracionJuradaService.update(id, updateDeclaracionJuradaDto);
    //       return res.status(HttpStatus.OK).json({
    //         status: ResponseStatus.Success,
    //         statusCode: HttpStatus.OK,
    //         message: `Declaración jurada actualizada con éxito.`,
    //         data: declaracion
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

    //   @Delete(':id')
    //   async remove(@Param('id') id: string, @Res() res) {
    //     try {
    //       const declaracion = await this.declaracionJuradaService.remove(id);
    //       return res.status(HttpStatus.OK).json({
    //         status: ResponseStatus.Success,
    //         statusCode: HttpStatus.NO_CONTENT,
    //         message: `Declaración jurada eliminada con éxito.`,
    //         data: declaracion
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
    @Get('reporte/json/:id')
    async declaracionJuradaById(@Param('id') id: string): Promise<SuccessResponse<FormularioPdf>> {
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


    //   @Post('otp/enviar')
    //   async enviarOtp(@Body() createOtpDto: CreateOtpDto, @Res() res) {
    //     try {
    //       const otp = await this.declaracionJuradaService.enviaOtpWhatsapp(createOtpDto);
    //       return res.status(HttpStatus.OK).json({
    //         status: ResponseStatus.Success,
    //         statusCode: HttpStatus.OK,
    //         message: otp.mensaje,
    //         data: {
    //           duracionSegundos: otp.otpInfo.duracionSegundos,
    //           expiracionTimestamp: otp.otpInfo.expiracionTimestamp,
    //           expiracionLegible: otp.otpInfo.expiracionLegible,
    //         }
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

    //   @Post('otp/verificar')
    //   verificarOtp(@Body() CheckOtpDto: CheckOtpDto, @Res() res) {
    //     try {
    //       const valido = this.declaracionJuradaService.verificaOtp(CheckOtpDto.codigo);
    //       return res.status(HttpStatus.OK).json({
    //         status: ResponseStatus.Success,
    //         statusCode: HttpStatus.OK,
    //         message: 'Código verificado correctamente.',
    //         data: valido
    //       });
    //       // return { status: valido ? 'ok' : 'error' };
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
