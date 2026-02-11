import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PsgPersonaRepository } from './psg_persona.repository';
import { RedisService } from 'src/Cache/Redis.service';
import { randomInt } from 'crypto';
import { PersonaInterface } from './interfaces/persona.interface';
import { CreateOtpDto } from './dto/create-otp.dto';
import { OtpInterface } from './interfaces/otp.interfaz';
import { DeclaracionJuradaService } from 'src/declaracion-jurada/declaracion-jurada.service';
import { personaFormularioInterface } from './interfaces/declaracion-jurada-persona.intreface';
import { HttpService } from '@nestjs/axios';

@Injectable()
export class PsgPersonaService {
  constructor(
    private readonly psgPersonaRepository: PsgPersonaRepository,
    private readonly declaracionJuradaService: DeclaracionJuradaService,
    private readonly redisService: RedisService,
    private readonly httpService: HttpService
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

  async obtenerUltimoIdFormulario(ci: string): Promise<string> {
    const idFormulario = await this.psgPersonaRepository.obtenerUltimoIdFormulario(ci);
    if (!idFormulario) throw new NotFoundException(`No se encontró un formulario de declaración jurada para la persona con Ci: ${ci}.`);
    return idFormulario;
  }

  // Devolvemos sugerencias de declaraciones juradas para una persona
  async obtenerSugerenciasDeclaracionJurada(ci: string, mes: string, anio: number): Promise<personaFormularioInterface> {
    const persona = await this.obtenerPersonaPorCi(ci);
    const actividadesDocentes = await this.declaracionJuradaService.actividadDocenteFormularioFecha(mes, anio);
    const actividadesExtra = await this.declaracionJuradaService.actividadExtraFormularioFecha(mes, anio);
    const actividadesAdministrativas = await this.declaracionJuradaService.actividadAdministrativaFormularioFecha(mes, anio);
    const idFormulario = await this.obtenerUltimoIdFormulario(ci);
    const profesionalesJubilados = await this.declaracionJuradaService.profesionalJubiladoFormularioId(idFormulario);

    const sugerenciaDeclaracionJurada: personaFormularioInterface = {
      persona: persona,
      actividadesDocentes: actividadesDocentes,
      actividadesAdministrativas: actividadesAdministrativas,
      actividadesExtras: actividadesExtra,
      profesionalesJubilados: profesionalesJubilados,
    }
    return sugerenciaDeclaracionJurada;
  }

  //TODO: Debemos separarlo
  // Verificar número de celular y generar OTP
  async verificaNumeroCelularPersona(numeroPersona: string, personaCi: string): Promise<string> {
    const TTL_SEGUNDOS = Number(process.env.OTP_TTL_SEGUNDOS) || 180;
    const res = await this.psgPersonaRepository.obtenerPersonaPorCi(personaCi);
    if (!res) throw new NotFoundException('Persona no encontrada');
    if (res.celular !== numeroPersona) {
      throw new BadRequestException('El número de celular no coincide con el registrado.');
    }
    // Generar OTP
    const otp = randomInt(100000, 999999).toString();
    const key = `otp:${personaCi}`;
    const redisObj = { otp, intentos: 0 };
    await this.redisService.set(key, JSON.stringify(redisObj), TTL_SEGUNDOS);

    return otp;
  }

  // Validar OTP
  async verificaOtp(personaCi: string, userOtp: string): Promise<boolean> {
    const MAX_INTENTOS = Number(process.env.OTP_MAX_INTENTOS) || 3;
    const key = `otp:${personaCi}`;

    const storedRaw = await this.redisService.get(key);
    if (!storedRaw) throw new UnauthorizedException('OTP expirado o inexistente');

    const stored = JSON.parse(storedRaw);

    if (stored.otp !== userOtp) {
      stored.intentos = (stored.intentos || 0) + 1;

      if (stored.intentos >= MAX_INTENTOS) {
        await this.redisService.delete(key);
        throw new UnauthorizedException(`OTP inválido. Superó los ${MAX_INTENTOS} intentos permitidos.`);
      }

      const ttl = await this.redisService.timeToLive(key);
      await this.redisService.set(key, JSON.stringify(stored), ttl);
      throw new UnauthorizedException(`OTP inválido. Intento ${stored.intentos} de ${MAX_INTENTOS}.`);
    }

    // OTP correcto → eliminar
    await this.redisService.delete(key);
    return true;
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

  async enviaOtpWhatsapp(createOtpDto: CreateOtpDto): Promise<{ otp: OtpInterface }> {
    const step = Number(process.env.TIME_OTP) || 30; // duración en segundos
    const minutos = Math.ceil(step / 60);
    const otp = await this.verificaNumeroCelularPersona(createOtpDto.celular, createOtpDto.persona);
    const mensaje = `🎓La Dirección de *Posgrado UPEA* le informa
            Estimado/a usuario/a,
            Su código de verificación es: *${otp}*
            Este código tiene una vigencia de *${minutos} ${minutos === 1 ? 'minuto' : 'minutos'}*.
            Por razones de seguridad, no comparta este código con terceros.`;
    await this.enviaMensaje(createOtpDto.celular, mensaje);
    const serverTime = Date.now();
    const expiresAt = serverTime + step * 1000;
    return {
      otp: {
        celular: this.mascaraNumeroCelular(createOtpDto.celular),
        duracionSegundos: step,
        expiracionTimestamp: Math.floor(expiresAt / 1000),
        expiracionCadena: new Date(expiresAt).toLocaleString(),
      }
    };
  }

  private mascaraNumeroCelular(numero: string): string {
    if (!numero || numero.length < 4) return numero;
    const first = numero[0];
    const second = numero[1];
    const last = numero.slice(-2);
    return first + second + '****' + last;
  }

}
