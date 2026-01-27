import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus, Query, UseGuards } from '@nestjs/common';
import { DeclaracionJuradaService } from './declaracion-jurada.service';
import { CreateDeclaracionJuradaDto } from './dto/create-declaracion-jurada.dto';
import { UpdateDeclaracionJuradaDto } from './dto/update-declaracion-jurada.dto';
import type { Response } from 'express';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { CreateOtpDto, CheckOtpDto, OtpSoporteDto } from './dto/create-otp.dto';
import { AuthGuard } from '@nestjs/passport';



@Controller('declaracion-jurada')
export class DeclaracionJuradaController {
  constructor(
    private readonly declaracionJuradaService: DeclaracionJuradaService,
  ) { }

  @Post()
  async create(@Body() createDeclaracionJuradaDto: CreateDeclaracionJuradaDto, @Res() res) {
    try {
      const declaracion = await this.declaracionJuradaService.upsertDeclaracion(createDeclaracionJuradaDto);
      return res.status(HttpStatus.CREATED).json(declaracion);
    } catch (error) {
      return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'error',
        message: error.message || 'Error al crear la declaración jurada.',
      });
    }
  }

  @Get("existe/:ci")
  async existeCarnet(@Param('ci') ci: string, @Res() res) {
    try {
      const existe = await this.declaracionJuradaService.existeCarnet(ci);
      return res.status(HttpStatus.OK).json(existe);
    } catch (error) {
      return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'error',
        message: error.message || 'Error al verificar la existencia del carnet.',
      });
    }
  }

  @Get()
  async findAll(@Query() paginationDto: PaginationDto, @Res() res) {
    try {
      const declaracion = await this.declaracionJuradaService.findAll(paginationDto);
      return res.status(HttpStatus.OK).json(declaracion);
    } catch (error) {
      return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'error',
        message: error.message || 'Error al obtener las declaraciones juradas.',
      });
    }
  }

  @Get('personas')
  async findAllPersonas(@Query() paginationDto: PaginationDto, @Res() res) {
    try {
      const declaracion = await this.declaracionJuradaService.findAllPersonas(paginationDto);
      return res.status(HttpStatus.OK).json(declaracion);
    } catch (error) {
      return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'error',
        message: error.message || 'Error al obtener a los usuarios.',
      });
    }
  }


  @Get('departamento/:expedido')
  async findAllExpedido(@Param('expedido') expedido: string, @Res() res) {
    try {
      const declaracion = await this.declaracionJuradaService.findAllExpedido(expedido);
      return res.status(HttpStatus.OK).json(declaracion);
    } catch (error) {
      return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'error',
        message: error.message || 'Error al obtener las declaraciones juradas.',
      });
    }
  }

  @Get('persona/:parametro')
  async findPersona(@Param('parametro') parametro: string, @Res() res) {
    try {
      const declaracion = await this.declaracionJuradaService.findOneDeclaracion(parametro);
      return res.status(HttpStatus.OK).json(declaracion);
    } catch (error) {
      return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: error.message || `Error al obtener las declaraciones jurada de la persona ${parametro}.`,
        status: HttpStatus.NOT_FOUND,
        statusCode: error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      });
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Res() res) {
    try {
      const declaracion = await this.declaracionJuradaService.findOne(id);
      return res.status(HttpStatus.OK).json(declaracion);
    } catch (error) {
      return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'error',
        message: error.message || 'Error al obtener la declaración jurada.',
      });
    }
  }

  @Get('fechas/:id')
  async findOneCiFechas(@Param('id') id: string, @Res() res) {
    try {
      const declaracion = await this.declaracionJuradaService.findOneCiFechas(id);
      return res.status(HttpStatus.OK).json(declaracion);
    } catch (error) {
      return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'error',
        message: error.message || 'Error al obtener la declaración jurada.',
      });
    }
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateDeclaracionJuradaDto: UpdateDeclaracionJuradaDto, @Res() res) {
    try {
      const declaracion = await this.declaracionJuradaService.update(id, updateDeclaracionJuradaDto);
      return res.status(HttpStatus.OK).json(declaracion);
    } catch (error) {
      return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'error',
        message: error.message || 'Error al actualizar la declaración jurada.',
      });
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Res() res) {
    try {
      const declaracion = await this.declaracionJuradaService.remove(id);
      return res.status(HttpStatus.OK).json(declaracion);
    } catch (error) {
      return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'error',
        message: error.message || 'Error al eliminar la declaración jurada.',
      });
    }
  }
  // reporte
  @Get('reporte/:id')
  async declaracionJuradaById(@Res() response: Response, @Param('id') id: string) {
    const pdfDoc = await this.declaracionJuradaService.declaracionJuradaById(id);
    response.setHeader('Content-Type', 'application/pdf');
    pdfDoc.info.Title = 'Declaración Jurada';
    pdfDoc.pipe(response);
    pdfDoc.end();
  }


  @Post('otp/enviar')
  async enviarOtp(@Body() createOtpDto: CreateOtpDto, @Res() res) {
    try {
      const otp = await this.declaracionJuradaService.enviaOtpWhatsapp(createOtpDto);
      return res.status(HttpStatus.OK).json({
        mensaje: otp.mensaje,
        otpInfo: {
          duracionSegundos: otp.otpInfo.duracionSegundos,
          expiracionTimestamp: otp.otpInfo.expiracionTimestamp,
          expiracionLegible: otp.otpInfo.expiracionLegible,
        }
      });
    } catch (error) {
      return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'error',
        message: error.message || 'Error al enviar el OTP.',
      });
    }
  }

  @Post('otp/soporte/generate-jwt')
  async generateJwt(@Res() res) {
    try {
      const token = await this.declaracionJuradaService.generateJwt(
        'otp-soporte-jwt'
      );
      return res.status(HttpStatus.OK).json({
        statusCode: HttpStatus.OK,
        message: 'Token generado correctamente',
        data: { access_token: token }
      });
    } catch (error) {
      return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'error',
        message: error.message || 'Error al generar el token JWT.',
      });
    }
  }

  // todo: 
  @UseGuards(AuthGuard('jwt'))
  @Post('otp/soporte/enviar')
  async soporteCelularCorreo(@Body() createOtpDto: OtpSoporteDto, @Res() res) {
    try {
      const otp = await this.declaracionJuradaService.soporteCelularCorreo(createOtpDto);
      return res.status(HttpStatus.OK).json({
        mensaje: 'Se actualizó correctamente los datos de contacto.',
        statusCode: HttpStatus.OK,
      });
    } catch (error) {
      return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'error',
        message: error.message || 'Error al eliminar la declaración jurada.',
      });
    }
  }

  @Post('otp/verificar')
  verificarOtp(@Body() CheckOtpDto: CheckOtpDto, @Res() res) {
    try {
      const valido = this.declaracionJuradaService.verificaOtp(CheckOtpDto.codigo);
      return res.status(HttpStatus.OK).json({ valido });
      // return { status: valido ? 'ok' : 'error' };
    } catch (error) {
      return res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'error',
        message: error.message || 'Error al eliminar la declaración jurada.',
      });
    }
  }

}
