import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PsgPersonaRepository } from './psg_persona.repository';
import { RedisService } from 'src/Cache/Redis.service';
import { randomBytes, randomInt } from 'crypto';
import { PersonaContactoInterface, PersonaContactoRespuestaInterface, PersonaInterface } from './interfaces/persona.interface';
import { CreateOtpDto } from './dto/create-otp.dto';
import { CodigoInterface, respuestaCodigo, verificaCodigo } from './interfaces/otp.interfaz';
import { DeclaracionJuradaService } from 'src/declaracion-jurada/declaracion-jurada.service';
import { personaFormularioInterface, sugerenciaDeclaracionJuradaInterface } from './interfaces/declaracion-jurada-persona.intreface';
import { HttpService } from '@nestjs/axios';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class PsgPersonaService {
  constructor(
    private readonly psgPersonaRepository: PsgPersonaRepository,
    private readonly declaracionJuradaService: DeclaracionJuradaService,
    private readonly redisService: RedisService,
    private readonly httpService: HttpService,
    private readonly jwtService: JwtService,
  ) { }


  async obtenerPersonaPorCi(ci: string): Promise<PersonaInterface> {
    const persona = await this.psgPersonaRepository.obtenerPersonaPorCi(ci);
    if (!persona)
      throw new NotFoundException(`No se encontró la persona con el Ci: ${ci}.`);
    return persona;
  }

  async verificarExistenciaPersona(ci: string): Promise<boolean> {
    const existe = await this.psgPersonaRepository.veridicarExistenciaPersona(ci);
    if (!existe) throw new NotFoundException(`No se encontró la persona con el Ci: ${ci}.`);
    return existe;
  }

  // Devolvemos sugerencias de declaraciones juradas para una persona
  async obtenerSugerenciasDeclaracionJurada(ci: string, mes: string, anio: number): Promise<personaFormularioInterface | PersonaInterface> {
    const persona = await this.obtenerPersonaPorCi(ci);
    const idFormulario = await this.psgPersonaRepository.obtenerUltimoIdFormulario(ci);
    if (!idFormulario) return persona; // Si no hay formulario, devolvemos solo la persona sin sugerencias
    const actividadesDocentes = await this.declaracionJuradaService.actividadDocenteFormularioFecha(mes, anio);
    const actividadesExtra = await this.declaracionJuradaService.actividadExtraFormularioFecha(mes, anio);
    const actividadesAdministrativas = await this.declaracionJuradaService.actividadAdministrativaFormularioFecha(mes, anio);
    const profesionalesJubilados = await this.declaracionJuradaService.profesionalJubiladoFormularioId(idFormulario);

    const sugerencias: sugerenciaDeclaracionJuradaInterface = {
      actividadesDocentes: actividadesDocentes,
      actividadesAdministrativas: actividadesAdministrativas,
      actividadesExtras: actividadesExtra,
      profesionalesJubilados: profesionalesJubilados,
    }
    const sugerenciaDeclaracion: personaFormularioInterface = {
      persona: persona,
      sugerenciasDeclaracionJurada: sugerencias
    }
    return sugerenciaDeclaracion;
  }


  // generar JWT
  async generateJwt(ci: string, scope: string) {
    return this.jwtService.sign(
      {
        id: ci,
        scope: scope,
        data: {
          dominio_origen: process.env.HOST_API
        },
      },
      {
        jwtid: randomBytes(16).toString('hex'),
        expiresIn: '10m',
      },
    );
  }

  //TODO: Debemos separarlo
  async obtenerPersonaCodigo(ci: string): Promise<PersonaContactoRespuestaInterface> {
    const personaContactoCodigo = await this.psgPersonaRepository.obtenerPersonaContactoParaOtp(ci);
    if (!personaContactoCodigo) throw new NotFoundException(`No se encontró la persona con el Ci: ${ci}.`);
    return {
      ci: personaContactoCodigo.ci,
      celularEnmascarado: personaContactoCodigo.celularEnmascarado,
      correoEnmascarado: personaContactoCodigo.correoEnmascarado
    };
  }

  // Verificar número de celular y generar OTP
  async verificaNumeroCelularPersona(numeroPersona: string, personaCi: string): Promise<respuestaCodigo> {
    const TTL_SEGUNDOS = Number(process.env.OTP_TTL_SEGUNDOS) || 180;
    const res = await this.psgPersonaRepository.obtenerPersonaContactoParaOtp(personaCi);
    if (!res) throw new NotFoundException('Persona no encontrada');
    if (res.celular !== numeroPersona) {
      throw new BadRequestException('El número de celular no coincide con el registrado.');
    }
    // Generar OTP
    const otp = randomInt(100000, 999999).toString();
    const key = `otp:${personaCi}`;
    const redisObj = { otp, intentos: 0 };
    await this.redisService.set(key, JSON.stringify(redisObj), TTL_SEGUNDOS);
    return {
      otp: otp,
      celularEnmascarado: res.celularEnmascarado,
      correoEnmascarado: res.correoEnmascarado
    };
  }

  // Validar OTP
  async verificaCodigo(personaCi: string, otp: string): Promise<verificaCodigo> {
    const MAX_INTENTOS = Number(process.env.OTP_MAX_INTENTOS) || 3;
    const key = `otp:${personaCi}`;

    const storedRaw = await this.redisService.get(key);
    if (!storedRaw) throw new UnauthorizedException('OTP expirado o inexistente');

    const stored = JSON.parse(storedRaw);

    if (stored.otp !== otp) {
      stored.intentos = (stored.intentos || 0) + 1;

      if (stored.intentos >= MAX_INTENTOS) {
        await this.redisService.delete(key);
        throw new UnauthorizedException(`Código inválido. Superó los ${MAX_INTENTOS} intentos permitidos.`);
      }

      const ttl = await this.redisService.timeToLive(key);
      await this.redisService.set(key, JSON.stringify(stored), ttl);
      throw new UnauthorizedException(`Código inválido. Intento ${stored.intentos} de ${MAX_INTENTOS}.`);
    }

    // Código correcto → eliminar
    await this.redisService.delete(key);
    const token = await this.generateJwt(personaCi, 'persona');
    return { personaCi, token };
  }


  private async enviaMensaje(celular: string, mensaje: string): Promise<void> {
    try {
      await this.httpService.axiosRef.post(`${process.env.SERVICE_WHAT}/enviar-mensaje`, {
        sesion: String(process.env.SESSION_NAME),
        numeroDestino: celular,
        mensaje: mensaje,
      });
    } catch (error) {
      throw new Error(`El servicio de WhatsApp (${process.env.SERVICE_WHAT}) no está disponible o ocurrió un error al enviar el mensaje: ${error.message}`);
    }
  }

  async enviaOtpWhatsapp(createOtpDto: CreateOtpDto): Promise<CodigoInterface> {
    const step = Number(process.env.TIME_OTP) || 30; // duración en segundos
    const minutos = Math.ceil(step / 60);
    const otp = await this.verificaNumeroCelularPersona(createOtpDto.celular, createOtpDto.personaCi);
    const mensaje = `🎓La Dirección de *Posgrado UPEA* le informa
            Estimado/a usuario/a,
            Su código de verificación es: *${otp.otp}*
            Este código tiene una vigencia de *${minutos} ${minutos === 1 ? 'minuto' : 'minutos'}*.
            Por razones de seguridad, no comparta este código con terceros.`;
    await this.enviaMensaje(createOtpDto.celular, mensaje);
    const serverTime = Date.now();
    const expiresAt = serverTime + step * 1000;
    return {
      personaCi: createOtpDto.personaCi,
      celularEnmascarado: otp.celularEnmascarado,
      duracionSegundos: step,
      expiracionTimestamp: Math.floor(expiresAt / 1000),
      expiracionCadena: new Date(expiresAt).toLocaleString(),
    }
  };
}
