import { Controller, Get, Post, Body, Param, HttpException, HttpCode, HttpStatus, UseGuards } from '@nestjs/common';
import { PsgPersonaService } from './psg_persona.service';
import { ResponseUtils } from 'src/common/utils/Response.utils';
import { SuccessResponse } from 'src/common/interfaces/CustomResponse.interface';
import { PersonaContactoRespuestaInterface, PersonaInterface } from './interfaces/persona.interface';
import { CodigoInterface, verificaCodigo } from './interfaces/otp.interfaz';
import { CreateOtpDto, CheckOtpDto } from './dto/create-otp.dto';
import { personaFormularioInterface } from './interfaces/declaracion-jurada-persona.intreface';
import { AuthGuard } from '@nestjs/passport';
import { ScopeGuard } from 'src/auth/guards/scope.guard';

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

  @UseGuards(AuthGuard('jwt'), new ScopeGuard('persona'))
  @Get("declaracion-jurada/:ci/:mes/:anio")
  async obtenerSugerenciasDeclaracionJurada(
    @Param('ci') ci: string,
    @Param('mes') mes: string,
    @Param('anio') anio: number
  ): Promise<SuccessResponse<personaFormularioInterface | PersonaInterface>> {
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

  @Get("codigo/:ci")
  async obtenerPersonaContactoParaOtp(@Param('ci') ci: string): Promise<SuccessResponse<PersonaContactoRespuestaInterface>> {
    try {
      const personaContacto = await this.psgPersonaService.obtenerPersonaCodigo(ci);
      return ResponseUtils.success(personaContacto, `Información de contacto para código obtenida exitosamente para CI ${ci}`);
    } catch (error: unknown) {
      const { statusCode, response } = ResponseUtils.fromError(
        error,
        `Error al obtener la información de contacto para código para CI ${ci}`
      );
      throw new HttpException(response, statusCode);
    }
  }

  @Post('codigo/enviar')
  @HttpCode(HttpStatus.OK)
  async enviarOtp(@Body() createOtpDto: CreateOtpDto): Promise<SuccessResponse<CodigoInterface>> {
    try {
      const otp = await this.psgPersonaService.enviaOtpWhatsapp(createOtpDto);
      return ResponseUtils.success(otp, `Código enviado correctamente al número`);
    } catch (error: unknown) {
      const { statusCode, response } = ResponseUtils.fromError(
        error,
        `Error al enviar el código al número ${createOtpDto.celular}`
      );
      throw new HttpException(response, statusCode);
    }
  }

  @Post('codigo/verificar')
  @HttpCode(HttpStatus.OK)
  async verificarOtp(@Body() CheckOtpDto: CheckOtpDto): Promise<SuccessResponse<verificaCodigo>> {
    try {
      const valido = await this.psgPersonaService.verificaCodigo(CheckOtpDto.personaCi, CheckOtpDto.codigo);
      return ResponseUtils.success(valido, `Código verificado correctamente para CI ${CheckOtpDto.personaCi}`);
    } catch (error: unknown) {
      const { statusCode, response } = ResponseUtils.fromError(
        error,
        `Error al verificar el código ${CheckOtpDto.codigo}`
      );
      throw new HttpException(response, statusCode);
    }
  }
}
