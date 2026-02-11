import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { PsgPersona } from "./entities/psg_persona.entity";
import { Repository } from "typeorm";
import { PersonaContactoInterface, PersonaInterface } from "./interfaces/persona.interface";

@Injectable()
export class PsgPersonaRepository {
    constructor(
        @InjectRepository(PsgPersona)
        private readonly personaRepository: Repository<PsgPersona>,
    ) { }

    async obtenerPersonaPorCi(ci: string): Promise<PersonaInterface | null> {
        const persona = await this.personaRepository
            .createQueryBuilder('pp')
            .select([
                'pp.id_persona as "idPersona"',
                `concat(pp.nombre, ' ', pp.paterno, ' ', pp.materno,
                    case when pp.apellido_casada is not null and length(trim(pp.apellido_casada)) > 0
                        then concat(' de ', pp.apellido_casada)												
                    end) as "nombresApellidos"`,
                `concat(pp.ci, ' ', pp.expedido) as ci`,
                'pp."tipo_documento" as "tipoDocumento"',
                'pp."fecha_nacimiento" as "fechaNacimiento"',
                'pp."celular" as "celular"',
                'pp."telefono" as "telefono"',
                'pp."celular_referencia" as "celularReferencia"',
                'pp."email" as "correo"',
                'pp."domicilio" as "domicilio"'
            ])
            .where('pp.ci = :ci', { ci })
            .getRawOne<PersonaInterface>();
        return persona ?? null;
    }

    async obtenerPersonaContactoParaOtp(ci: string): Promise<PersonaContactoInterface | null> {
        const persona = await this.personaRepository
            .createQueryBuilder('pp')
            .select([
                'pp."id_persona" as "idPersona"',
                `concat(pp.ci, ' ', pp.expedido) as ci`,
                'pp."celular" as "celular"',
                `concat(left(pp.celular, 2), repeat('*', length(pp.celular) - 4), right(pp.celular, 2)) as "celularEnmascarado"`,
                'pp."email" as "correo"',
                `concat(left(pp.email, 2), repeat('*', (position('@' in pp.email) - 1) - 2), substring(pp.email from position('@' in pp.email))) as "correoEnmascarado"`
            ])
            .where('pp.ci = :ci', { ci })
            .getRawOne<PersonaContactoInterface>();
        return persona ?? null;
    }

    async veridicarExistenciaPersona(ci: string): Promise<boolean> {
        const existe = await this.personaRepository
            .createQueryBuilder('pp')
            .select(
                'EXISTS (SELECT 1 FROM principal.psg_persona pp2 WHERE pp2.ci = :ci)',
                'existePersona',
            )
            .setParameter('ci', ci)
            .getRawOne<{ existePersona: boolean }>();
        return existe?.existePersona ?? false;
    }

    async obtenerUltimoIdFormulario(ci: string): Promise<string | null> {
        const idFormulario = await this.personaRepository
            .createQueryBuilder('pp')
            .select('pfdj."id_formulario_declaracion_jurada" as "idFormularioDeclaracionJurada"')
            .leftJoin('psg_formulario_declaracion_jurada', 'pfdj', 'pfdj.id_persona=pp.id_persona')
            .where('pp.ci = :ci', { ci })
            .orderBy('pfdj."numero_declaracion"', 'DESC')
            .getRawOne<{ idFormularioDeclaracionJurada: string }>();
        return idFormulario?.idFormularioDeclaracionJurada ?? null;
    }
}