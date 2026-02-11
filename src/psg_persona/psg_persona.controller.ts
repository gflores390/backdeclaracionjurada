import { Controller, Get, Post, Body, Param, HttpException, HttpCode, HttpStatus } from '@nestjs/common';
import { PsgPersonaService } from './psg_persona.service';
import { ResponseUtils } from 'src/common/utils/Response.utils';
import { SuccessResponse } from 'src/common/interfaces/CustomResponse.interface';
import { PersonaInterface } from './interfaces/persona.interface';
import { OtpInterface } from './interfaces/otp.interfaz';
import { CreateOtpDto, CheckOtpDto } from './dto/create-otp.dto';
import { personaFormularioInterface } from './interfaces/declaracion-jurada-persona.intreface';

@Controller('persona')
export class PsgPersonaController {
  constructor(private readonly psgPersonaService: PsgPersonaService) { }

  @Get(":ci")
  async obtenerPersonaPorCi(@Param('ci') ci: string): Promise<SuccessResponse<PersonaInterface>> {
    try {
      const persona = await this.psgPersonaService.obtenerPersonaPorCi(ci);
      return ResponseUtils.success(persona, `Persona obtenida exitosamente`);
    } catch (error: unknown) {
      const { statusCode, response } = ResponseUtils.fromError(
        error,
        `Error al obtener la persona con CI ${ci}`
      );
      throw new HttpException(response, statusCode);
    }
  }

  @Get("verifica/:ci")
  async verificarExistenciaPersona(@Param('ci') ci: string): Promise<SuccessResponse<boolean>> {
    try {
      const persona = await this.psgPersonaService.verificarExistenciaPersona(ci);
      return ResponseUtils.success(persona, `Verificación de existencia para CI ${ci} realizada exitosamente`);
    } catch (error: unknown) {
      const { statusCode, response } = ResponseUtils.fromError(
        error,
        `Error al verificar la existencia de la persona con CI ${ci}`
      );
      throw new HttpException(response, statusCode);
    }
  }

  @Get("declaracion-jurada/:ci/:mes/:anio")
  async obtenerSugerenciasDeclaracionJurada(
    @Param('ci') ci: string,
    @Param('mes') mes: string,
    @Param('anio') anio: number
  ): Promise<SuccessResponse<personaFormularioInterface>> {
    try {
      const sugerencias = await this.psgPersonaService.obtenerSugerenciasDeclaracionJurada(ci, mes, anio);
      return ResponseUtils.success(sugerencias, `Sugerencias de declaración jurada obtenidas exitosamente para CI ${ci}, mes ${mes} y año ${anio}`);
    } catch (error: unknown) {
      const { statusCode, response } = ResponseUtils.fromError(
        error,
        `Error al obtener las sugerencias de declaración jurada para CI ${ci}, mes ${mes} y año ${anio}`
      );
      throw new HttpException(response, statusCode);
    }
  }

  //TODO: Debemos separarlo
  @Post('otp/enviar')
  @HttpCode(HttpStatus.OK)
  async enviarOtp(@Body() createOtpDto: CreateOtpDto): Promise<SuccessResponse<{ otp: OtpInterface }>> {
    try {
      const otp = await this.psgPersonaService.enviaOtpWhatsapp(createOtpDto);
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
  @HttpCode(HttpStatus.OK)
  async verificarOtp(@Body() CheckOtpDto: CheckOtpDto): Promise<SuccessResponse<{ valido: boolean }>> {
    try {
      const valido = await this.psgPersonaService.verificaOtp(CheckOtpDto.persona_ci, CheckOtpDto.codigo);
      return ResponseUtils.success({ valido }, `OTP verificado correctamente, válido: ${valido}`);
    } catch (error: unknown) {
      const { statusCode, response } = ResponseUtils.fromError(
        error,
        `Error al verificar el OTP ${CheckOtpDto.codigo}`
      );
      throw new HttpException(response, statusCode);
    }
  }
}
