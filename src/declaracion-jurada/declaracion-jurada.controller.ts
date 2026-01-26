import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus, Query } from '@nestjs/common';
import { DeclaracionJuradaService } from './declaracion-jurada.service';
import { CreateDeclaracionJuradaDto } from './dto/create-declaracion-jurada.dto';
import { UpdateDeclaracionJuradaDto } from './dto/update-declaracion-jurada.dto';
import type { Response } from 'express';
import { HttpService } from '@nestjs/axios';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { CreateOtpDto, CheckOtpDto } from './dto/create-otp.dto';

@Controller('declaracion-jurada')
export class DeclaracionJuradaController {
  constructor(
    private readonly declaracionJuradaService: DeclaracionJuradaService,
    private readonly httpService: HttpService,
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
      const step = Number(process.env.TIME_OTP) || 30; // duración en segundos
      const minutos = Math.ceil(step / 60);
      console.log('TIME_OTP:', createOtpDto.celular, createOtpDto.persona, process.env.SESSION_NAME);
      const otp = await this.declaracionJuradaService.verificaNumero(createOtpDto.celular, createOtpDto.persona);
      await this.httpService.axiosRef.post(`${process.env.SERVICE_WHAT}/enviar-mensaje`, {
        sesion: String(process.env.SESSION_NAME),
        numeroDestino: createOtpDto.celular,
        // mensaje: `Tu código para verificar es: ${otp} Tiene una duración de ${step} segundos.`,
        mensaje: `🎓 Verificación de acceso *Declaración Jurada*

        Estimado/a usuario/a,

        Su código de verificación es: *${otp}*

        Este código tiene una vigencia de *${minutos} ${minutos === 1 ? 'minuto' : 'minutos'}*.
        Por razones de seguridad, no comparta este código con terceros.`

      });
      console.log('oli', process.env.SERVICE_WHAT + '/enviar-mensaje' + createOtpDto.celular + process.env.SESSION_NAME);
      const serverTime = Date.now();
      const expiresAt = serverTime + step * 1000;
      return res.status(HttpStatus.OK).json({
        mensaje: `OTP enviado correctamente al número ${createOtpDto.celular}`,
        otpInfo: {
          duracionSegundos: step,            // duración en segundos
          expiracionTimestamp: expiresAt, // timestamp en ms
          expiracionLegible: new Date(expiresAt).toLocaleTimeString('es-BO'), // hora legible en español
        }
      });
    } catch (error) {
      console.log('error otp:', error);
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
