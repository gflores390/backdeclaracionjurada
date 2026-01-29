// import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus, Query, UseGuards } from '@nestjs/common';
// import { DeclaracionJuradaService } from './declaracion-jurada.service';
// import { CreateDeclaracionJuradaDto } from './dto/create-declaracion-jurada.dto';
// import { UpdateDeclaracionJuradaDto } from './dto/update-declaracion-jurada.dto';
// import type { Response } from 'express';
// import { PaginationDto } from 'src/common/dtos/pagination.dto';
// import { ResponseStatus } from 'src/common/response';
// import { CreateOtpDto, CheckOtpDto, OtpSoporteDto } from './dto/create-otp.dto';
// import { AuthGuard } from '@nestjs/passport';



// @Controller('declaracion-jurada')
// export class DeclaracionJuradaController {
//   constructor(
//     private readonly declaracionJuradaService: DeclaracionJuradaService,
//   ) { }

//   @Post()
//   async create(@Body() createDeclaracionJuradaDto: CreateDeclaracionJuradaDto, @Res() res) {
//     try {
//       const declaracion = await this.declaracionJuradaService.upsertDeclaracion(createDeclaracionJuradaDto);
//       return res.status(HttpStatus.CREATED).json({
//         status: ResponseStatus.Success,
//         statusCode: HttpStatus.CREATED,
//         message: `Declaración jurada creada con éxito.`,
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
//   // reporte
//   @Get('reporte/:id')
//   async declaracionJuradaById(@Res() response: Response, @Param('id') id: string) {
//     const pdfDoc = await this.declaracionJuradaService.declaracionJuradaById(id);
//     response.setHeader('Content-Type', 'application/pdf');
//     pdfDoc.info.Title = 'Declaración Jurada';
//     pdfDoc.pipe(response);
//     pdfDoc.end();
//   }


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

// }
