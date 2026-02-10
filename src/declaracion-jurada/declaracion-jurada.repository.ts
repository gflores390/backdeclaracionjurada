import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { QueryRunner, Repository } from "typeorm";
import {
    PsgActividadAdministrativaPublicaPrivado,
    PsgActividadDocente, PsgActividadExtraUniversitaria, PsgDias,
    PsgFormulario, PsgHorario, PsgProfesionalJubilado
} from "src/declaracion-jurada/entities";
import { PsgGestion } from "src/psg_unidad_academica/entities";
import { PsgPersona } from "src/psg_persona/entities/psg_persona.entity";
import { CreateFormularioDto, EstadoFormulario } from "./dto/create-declaracion-jurada.dto";
import { ActividadAdministrativa, ActividadDocente, ActividadExtra, FormularioInterface, ProfesionalJubilado } from "src/reports/declaracion-jurada.interface";
import { PersonaFormulario } from "./interfaces/declaracion-jurada-persona.intreface";


@Injectable()
export class DeclaracionJuradaRepository {
    constructor(
        @InjectRepository(PsgDias)
        private readonly diasRepository: Repository<PsgDias>,
        @InjectRepository(PsgHorario)
        private readonly horarioRepository: Repository<PsgHorario>,

        @InjectRepository(PsgActividadDocente)
        private readonly actividadDocenteRepository: Repository<PsgActividadDocente>,
        @InjectRepository(PsgActividadExtraUniversitaria)
        private readonly actividadExtraRepository: Repository<PsgActividadExtraUniversitaria>,
        @InjectRepository(PsgActividadAdministrativaPublicaPrivado)
        private readonly actividadAdministrativaRepository: Repository<PsgActividadAdministrativaPublicaPrivado>,
        @InjectRepository(PsgProfesionalJubilado)
        private readonly profesionalJubiladoRepository: Repository<PsgProfesionalJubilado>,

        @InjectRepository(PsgFormulario)
        private readonly formularioRepository: Repository<PsgFormulario>,

        @InjectRepository(PsgGestion)
        private readonly gestionRepository: Repository<PsgGestion>,

        @InjectRepository(PsgPersona)
        private readonly personaRepository: Repository<PsgPersona>,

    ) { }

    async obtenerCorrelativoFormulario(idGestion: number, queryRunner: QueryRunner): Promise<{ nroDeclaracion: number }> {
        await queryRunner.manager.query(
            `SELECT pg_advisory_xact_lock($1)`,
            [idGestion]);
        const ultimoCorrelativo = await queryRunner.manager
            .createQueryBuilder()
            .select("COALESCE(MAX(pfdj.numero_declaracion), 0)", "nroDeclaracion")
            .from(PsgFormulario, "pfdj")
            .where("pfdj.id_gestion = :idGestion", { idGestion })
            .getRawOne();
        return { nroDeclaracion: ultimoCorrelativo.nroDeclaracion + 1 };
    }

    private sumatoriaTotalActividades(dto: CreateFormularioDto): { total: number } {
        let sumaTotal: number = 0;
        if (dto.actividadesDocentes?.length) {
            for (const actividadDocente of dto.actividadesDocentes) {
                sumaTotal += Number(actividadDocente.totalGanado);
            }
        }
        if (dto.actividadesExtra?.length) {
            for (const actividadExtra of dto.actividadesExtra) {
                sumaTotal += Number(actividadExtra.totalGanado);
            }
        }
        if (dto.actividadesAdministrativa?.length) {
            for (const actividadAdministrativa of dto.actividadesAdministrativa) {
                sumaTotal += Number(actividadAdministrativa.totalGanado);
            }
            if (dto.profesionalesJubilados?.length) {
                for (const profesionalJubilado of dto.profesionalesJubilados) {
                    sumaTotal += Number(profesionalJubilado.montoTitular);
                }
            }
        }
        return { total: sumaTotal };
    }

    async crearFormulario(dto: CreateFormularioDto, queryRunner?: QueryRunner): Promise<{ uuidFormulario: string }> {
        const manager = queryRunner ? queryRunner.manager : this.formularioRepository.manager;
        const formulario = this.formularioRepository.create({
            numeroDeclaracion: dto.numeroDeclaracion,
            mesDeclaracion: dto.mesDeclaracion,
            idGestion: { idGestion: dto.idGestion },
            idPersona: { idPersona: dto.idPersona },
            sumatoriaTotal: this.sumatoriaTotalActividades(dto).total,
            fechaDeclaracion: dto.fechaDeclaracion,
            estado: dto.estado
        });

        const savedFormulario = queryRunner
            ? await manager.save(formulario)
            : await this.formularioRepository.save(formulario);

        // Actividades Docentes
        if (dto.actividadesDocentesId?.length) {
            for (const actividadDocente of dto.actividadesDocentesId) {
                // Relacionar con el formulario
                await manager.createQueryBuilder()
                    .relation(PsgActividadDocente, "idFormulario")
                    .of(actividadDocente)
                    .add(savedFormulario);
            }
        }

        if (dto.actividadesDocentes?.length) {
            for (const actividadDocente of dto.actividadesDocentes) {
                let savedHorariosDocente: number[] = [];
                const actividad = this.actividadDocenteRepository.create({
                    dependenciaDecanaturaArea: actividadDocente.dependenciaDecanaturaArea,
                    carreraInstituto: actividadDocente.carreraInstituto,
                    materiaSigla: actividadDocente.materiaSigla,
                    categoriaDocente: actividadDocente.categoriaDocente,
                    cargo: actividadDocente.cargo,
                    cargaHoraria: actividadDocente.cargaHoraria,
                    fechaInicio: actividadDocente.fechaInicio,
                    fechaFin: actividadDocente.fechaFin,
                    totalGanado: actividadDocente.totalGanado
                });
                const savedActividad = await manager.save(actividad);
                if (!savedActividad)
                    throw new NotFoundException(`Error al guardar la actividad docente.`);

                if (actividadDocente.horarios?.length) {
                    for (const horario of actividadDocente.horarios) {

                        const nuevoHorario = this.horarioRepository.create({
                            horaInicio: horario.horaInicio,
                            horaFin: horario.horaFin,
                            idDia: horario.idDia
                        });
                        const savedHorario = await manager.save(nuevoHorario);
                        if (!savedHorario)
                            throw new NotFoundException(`Error al guardar el horario de actividad docente.`);
                        savedHorariosDocente.push(savedHorario.idHorario);
                    }
                }
                // Relacionar con el formulario
                await manager.createQueryBuilder()
                    .relation(PsgActividadDocente, "idFormulario")
                    .of(savedActividad)
                    .add(savedFormulario);

                // Relacionar horarios
                if (actividadDocente.horarios?.length) {
                    const horarioIds = savedHorariosDocente;
                    await manager.createQueryBuilder()
                        .relation(PsgActividadDocente, "horarios")
                        .of(savedActividad)
                        .add(horarioIds);
                }

            }
        }
        // Actividades Extrauniversitarias
        if (dto.actividadesExtraId?.length) {
            for (const actividadExtra of dto.actividadesExtraId) {
                // Relacionar con el formulario
                await manager.createQueryBuilder()
                    .relation(PsgActividadExtraUniversitaria, "idFormulario")
                    .of(actividadExtra)
                    .add(savedFormulario);
            }
        }
        if (dto.actividadesExtra?.length) {
            for (const actividaExtraUni of dto.actividadesExtra) {
                let savedHorariosExtra: number[] = [];
                const actividad = this.actividadExtraRepository.create({
                    nombreInstitucion: actividaExtraUni.nombreInstitucion,
                    nivelCargoOcupacional: actividaExtraUni.nivelCargoOcupacional,
                    categoriaDocente: actividaExtraUni.categoriaDocente,
                    actividadPublicaPrivada: actividaExtraUni.actividadPublicaPrivada,
                    cargaHoraria: actividaExtraUni.cargaHoraria,
                    fechaInicio: actividaExtraUni.fechaInicio,
                    fechaFin: actividaExtraUni.fechaFin,
                    totalGanado: actividaExtraUni.totalGanado
                });

                const savedActividadExtra = queryRunner ? await manager.save(actividad) : await this.actividadExtraRepository.save(actividad);
                if (!savedActividadExtra)
                    throw new NotFoundException(`Error al guardar la actividad extrauniversitaria.`);

                if (actividaExtraUni.horarios?.length) {
                    for (const horario of actividaExtraUni.horarios) {

                        const nuevoHorario = this.horarioRepository.create({
                            horaInicio: horario.horaInicio,
                            horaFin: horario.horaFin,
                            idDia: horario.idDia
                        });

                        const savedHorario = await manager.save(nuevoHorario);
                        if (!savedHorario)
                            throw new NotFoundException(`Error al guardar el horario de actividad extrauniversitaria.`);
                        savedHorariosExtra.push(savedHorario.idHorario);
                    }
                }
                // Relacionar con el formulario
                await manager.createQueryBuilder()
                    .relation(PsgActividadExtraUniversitaria, "idFormulario")
                    .of(savedActividadExtra)
                    .add(savedFormulario);

                // Relacionar horarios
                if (actividaExtraUni.horarios?.length) {
                    const horarioIds = savedHorariosExtra;
                    await manager.createQueryBuilder()
                        .relation(PsgActividadExtraUniversitaria, "horarios")
                        .of(savedActividadExtra)
                        .add(horarioIds);
                }
            }
        }

        // Actividades Administrativas
        if (dto.actividadesAdministrativaId?.length) {
            for (const actividadAdministrativa of dto.actividadesAdministrativaId) {
                // Relacionar con el formulario
                await manager.createQueryBuilder()
                    .relation(PsgActividadAdministrativaPublicaPrivado, "idFormulario")
                    .of(actividadAdministrativa)
                    .add(savedFormulario);
            }
        }
        if (dto.actividadesAdministrativa?.length) {
            for (const actividadAdministrativa of dto.actividadesAdministrativa) {
                let savedHorariosAdministrativa: number[] = [];
                const actividad = this.actividadAdministrativaRepository.create({
                    nombreInstitucion: actividadAdministrativa.nombreInstitucion,
                    nivelCargoOcupacional: actividadAdministrativa.nivelCargoOcupacional,
                    actividadPublicaPrivada: actividadAdministrativa.actividadPublicaPrivada,
                    fechaInicio: actividadAdministrativa.fechaInicio,
                    fechaFin: actividadAdministrativa.fechaFin,
                    cargaHoraria: actividadAdministrativa.cargaHoraria,
                    totalGanado: actividadAdministrativa.totalGanado
                });

                const savedActividad = await manager.save(actividad);
                if (actividadAdministrativa.horarios?.length) {
                    for (const horario of actividadAdministrativa.horarios) {
                        const nuevoHorario = this.horarioRepository.create({
                            horaInicio: horario.horaInicio,
                            horaFin: horario.horaFin,
                            idDia: horario.idDia
                        });

                        const savedHorario = await manager.save(nuevoHorario);
                        if (!savedHorario)
                            throw new NotFoundException(`Error al guardar el horario de actividad administrativa.`);
                        savedHorariosAdministrativa.push(savedHorario.idHorario);
                    }
                }

                // Relacionar con el formulario
                await manager.createQueryBuilder()
                    .relation(PsgActividadAdministrativaPublicaPrivado, "idFormulario")
                    .of(savedActividad)
                    .add(savedFormulario);

                // Relacionar horarios
                if (actividadAdministrativa.horarios?.length) {
                    const horarioIds = savedHorariosAdministrativa;
                    await manager.createQueryBuilder()
                        .relation(PsgActividadAdministrativaPublicaPrivado, "horarios")
                        .of(savedActividad)
                        .add(horarioIds);
                }

            }
        }

        //  Profesionales Jubilados
        if (dto.profesionalesJubiladosId?.length) {
            for (const profesionalJubilado of dto.profesionalesJubiladosId) {
                // Relacionar con el formulario
                await manager.createQueryBuilder()
                    .relation(PsgProfesionalJubilado, "idFormulario")
                    .of(profesionalJubilado)
                    .add(savedFormulario);
            }
        }
        if (dto.profesionalesJubilados?.length) {
            for (const profDto of dto.profesionalesJubilados) {
                const profesional = this.profesionalJubiladoRepository.create({
                    nombreInstitucion: profDto.nombreInstitucion,
                    nivelCargoOcupacional: profDto.nivelCargoOcupacional,
                    fechaJubilacion: profDto.fechaJubilacion,
                    montoTitular: profDto.montoTitular
                });

                const savedProfesional = queryRunner ? await manager.save(profesional) : await this.profesionalJubiladoRepository.save(profesional);
                if (!savedProfesional)
                    throw new NotFoundException(`Error al guardar el profesional jubilado.`);

                await manager.createQueryBuilder()
                    .relation(PsgProfesionalJubilado, "idFormulario")
                    .of(savedProfesional)
                    .add(savedFormulario.idFormulario);
            }
        }
        return { uuidFormulario: savedFormulario.idFormulario };
    }

    // CONULTA PARA EL REPORTE PDF
    async obtenerFormularioPdf(idFormulario: string, queryRunner?: QueryRunner): Promise<FormularioInterface> {
        const manager = queryRunner ? queryRunner.manager : this.formularioRepository.manager;
        const consulta = `
            --HORARIOS ACTIVIDAD DOCENTE
        with cte_horario_ad as (
            select phad.id_actividad_docente_administrativa_upea, json_agg(json_build_object(
                'horaInicio', ph.hora_inicio,
                'horaFin', ph.hora_fin,
                'dia', pd.dia
            )) as horario_actividad
            from declaracion_jurada.psg_horarios_actividad_docente phad 
             join declaracion_jurada.psg_horarios ph
        on(ph.id_horario = phad.id_horario)
             join declaracion_jurada.psg_dias pd
        on(pd.id_dia = ph.id_dia)
            group by phad.id_actividad_docente_administrativa_upea  
            ),
        --ACTIVIDAD DOCENTE
        actividad_docente as (
            select padf.id_formulario_declaracion_jurada, json_agg(json_build_object(
                'dependenciaDecanaturaArea', padau.dependencia_decanatura_area,
                'carreraInstituto', padau.carrera_instituto,
                'materiaSigla', padau.materia_sigla,
                'categoriaDocente', padau.categoria_docente,
                'cargo', padau.cargo,
                'cargaHoraria', padau.carga_horaria,
                'fechaInicio', padau.fecha_inicio,
                'fechaFin', padau.fecha_fin,
                'totalGanado', padau.total_ganado,
                'horarios', coalesce(cteh.horario_actividad, '[]':: json)
            )) as actividad_docente
            from declaracion_jurada.psg_actividad_docente_formulario padf 
            left join declaracion_jurada.psg_actividad_docente_administrativa_upea padau
        on(padf.id_actividad_docente_administrativa_upea = padau.id_actividad_docente_administrativa_upea)
            left join cte_horario_ad cteh
        on(cteh.id_actividad_docente_administrativa_upea = padf.id_actividad_docente_administrativa_upea)
            group by padf.id_formulario_declaracion_jurada
            ),
        --HORARIOS ACTIVIDAD ADMINISTRATIVA
        cte_horario_aa as (
            select pha.id_actividad_administrativa_publica_privado, json_agg(json_build_object(
                'horaInicio', ph.hora_inicio,
                'horaFin', ph.hora_fin,
                'dia', pd.dia
            )) as horario_aa
            from declaracion_jurada.psg_horarios_administrativa pha 
             join declaracion_jurada.psg_horarios ph
        on(ph.id_horario = pha.id_horario)
             join declaracion_jurada.psg_dias pd
        on(pd.id_dia = ph.id_dia)
            group by pha.id_actividad_administrativa_publica_privado 
            ),
        --ACTIVIDAD ADMINISTRATIVA
        actividad_administrativa as (
            select paaf.id_formulario_declaracion_jurada, json_agg(json_build_object(
                'nombreInstitucion', paapp.nombre_institucion,
                'nivelCargoOcupacional', paapp.nivel_cargo_ocupacional,
                'actividadPublicaPrivada', paapp.actividad_publica_privada,
                'fechaInicio', paapp.fecha_inicio,
                'fechaFin', paapp.fecha_fin,
                'cargaHoraria', paapp.carga_horaria,
                'totalGanado', paapp.total_ganado,
                'horarios', coalesce(cteha.horario_aa, '[]':: json)
            )) as actividad_administrativa
            from declaracion_jurada.psg_actividad_administrativa_publica_privado paapp 
            right join declaracion_jurada.psg_actividad_administrativa_formulario paaf
        on(paapp.id_actividad_administrativa_publica_privado = paaf.id_actividad_administrativa_publica_privado)
            left join cte_horario_aa cteha
        on(cteha.id_actividad_administrativa_publica_privado = paaf.id_actividad_administrativa_publica_privado)
            group by paaf.id_formulario_declaracion_jurada 
            ),
        --HORARIOS EXTRA UNIVERSITARIA
        cte_horario_actividad_extrauniversitaria as (
            select pheu.id_actividad_extra_universitaria, json_agg(json_build_object(
                'horaInicio', ph.hora_inicio,
                'horaFin', ph.hora_fin,
                'dia', pd.dia
            )) as horario_eu
            from declaracion_jurada.psg_horarios_extra_universitaria pheu
             join declaracion_jurada.psg_horarios ph
        on(ph.id_horario = pheu.id_horario)
             join declaracion_jurada.psg_dias pd
        on(pd.id_dia = ph.id_dia)
            group by pheu.id_actividad_extra_universitaria 
            ),
        --ACTIVIDAD EXTRA UNIVERSITARIA
        actividad_extra as (
            select paef.id_formulario_declaracion_jurada, json_agg(json_build_object(
                'nombreInstitucion', paeu.nombre_institucion,
                'nivelCargoOcupacional', paeu.nivel_cargo_ocupacional,
                'categoriaDocente', paeu.categoria_docente,
                'actividadPublicaPrivada', paeu.actividad_publica_privada,
                'cargaHoraria', paeu.carga_horaria,
                'fechaInicio', paeu.fecha_inicio,
                'fechaFin', paeu.fecha_fin,
                'totalGanado', paeu.total_ganado,
                'horarios', coalesce(cthae.horario_eu, '[]':: json)
            )) as actividad_extrauniversitaria
            from declaracion_jurada.psg_actividad_extra_universitaria paeu
            right join declaracion_jurada.psg_actividad_extra_formulario paef
        on(paeu.id_actividad_extra_universitaria = paef.id_actividad_extra_universitaria)
            left join cte_horario_actividad_extrauniversitaria cthae
        on(paef.id_actividad_extra_universitaria = cthae.id_actividad_extra_universitaria)
            group by paef.id_formulario_declaracion_jurada  
            ),
        profesional_jubilado as (
            select ppjf.id_formulario_declaracion_jurada, json_agg(json_build_object(
                'nombreInstitucion', ppj.nombre_institucion,
                'nivelCargoOcupacional', ppj.nivel_cargo_ocupacional,
                'fechaJubilacion', ppj.fecha_jubilacion,
                'montoTitular', ppj.monto_titular
            )) profesional_jubilado
            from declaracion_jurada.psg_profesional_jubilado_formulario ppjf 
            left join declaracion_jurada.psg_profesional_jubilado ppj
        on(ppjf.id_profesional_jubilado = ppj.id_profesional_jubilado)
            group by ppjf.id_formulario_declaracion_jurada
            )
        --FORMULARIO JSON
            select json_build_object(
            'numeroDeclaracion', concat('DJ-', lpad(pfdj.numero_declaracion:: text, 3, '0'), '-', lpad(extract(month from pfdj.fecha_declaracion):: text, 2, '0'), '-', extract(year from pfdj.fecha_declaracion), '/DPG'),
            'mesDeclaracion', pfdj.mes_declaracion,
            'gestion', pg.gestion,
            'persona', jsonb_build_object(
                'nombresApellidos', concat(pp.nombre, ' ', pp.paterno, ' ', pp.materno,
											case when pp.apellido_casada is not null and length(trim(pp.apellido_casada)) > 0
												then concat(' de ', pp.apellido_casada)												
											end),
                'ci', concat(pp.ci, ' ', pp.expedido),
                'tipoDocumento', pp.tipo_documento,
                'fechaNacimiento', pp.fecha_nacimiento,
                'celular', pp.celular,
                'telefono', pp.telefono,
                'celularReferencia', pp.celular_referencia,
                'correo', pp.email,
                'domicilio', pp.domicilio
            ),
            'sumatoriaTotal', pfdj.sumatoria_total,
            'fechaDeclaracion', pfdj.fecha_declaracion,
            'estado', pfdj.estado,
            'actividadesDocentes', COALESCE(cte_ad.actividad_docente, '[]':: json),
            'actividadesAdministrativa', COALESCE(cte_aa.actividad_administrativa, '[]':: json),
            'actividadesExtra', COALESCE(cte_ae.actividad_extrauniversitaria, '[]':: json),
            'profesionalesJubilados', COALESCE(cte_pj.profesional_jubilado, '[]':: json)
        ) as pdf
        from principal.psg_persona pp 
        left join declaracion_jurada.psg_formulario_declaracion_jurada pfdj
        on(pp.id_persona = pfdj.id_persona)
        left join academico.psg_gestion pg
        on(pfdj.id_gestion = pg.id_gestion)
        left join actividad_docente cte_ad
        on(cte_ad.id_formulario_declaracion_jurada = pfdj.id_formulario_declaracion_jurada)
        left join actividad_administrativa cte_aa
        on(cte_aa.id_formulario_declaracion_jurada = pfdj.id_formulario_declaracion_jurada)
        left join actividad_extra cte_ae
        on(cte_ae.id_formulario_declaracion_jurada = pfdj.id_formulario_declaracion_jurada)
        left join profesional_jubilado cte_pj
        on(cte_pj.id_formulario_declaracion_jurada = pfdj.id_formulario_declaracion_jurada)
        where pfdj.id_formulario_declaracion_jurada = $1
            `;
        const resultado = await manager.query(consulta, [idFormulario]);
        return resultado[0]?.pdf ?? null;
    }

    async obtenerFormulariosCiGestionMes(ci: string, idGestion: number, mes: string, queryRunner?: QueryRunner): Promise<FormularioInterface[]> {
        const manager = queryRunner ? queryRunner.manager : this.formularioRepository.manager;
        const consulta = `
            --HORARIOS ACTIVIDAD DOCENTE
        with cte_horario_ad as (
            select phad.id_actividad_docente_administrativa_upea, json_agg(json_build_object(
                'horaInicio', ph.hora_inicio,
                'horaFin', ph.hora_fin,
                'dia', pd.dia
            )) as horario_actividad
            from declaracion_jurada.psg_horarios_actividad_docente phad 
             join declaracion_jurada.psg_horarios ph
        on(ph.id_horario = phad.id_horario)
             join declaracion_jurada.psg_dias pd
        on(pd.id_dia = ph.id_dia)
            group by phad.id_actividad_docente_administrativa_upea  
            ),
        --ACTIVIDAD DOCENTE
        actividad_docente as (
            select padf.id_formulario_declaracion_jurada, json_agg(json_build_object(
                'dependenciaDecanaturaArea', padau.dependencia_decanatura_area,
                'carreraInstituto', padau.carrera_instituto,
                'materiaSigla', padau.materia_sigla,
                'categoriaDocente', padau.categoria_docente,
                'cargo', padau.cargo,
                'cargaHoraria', padau.carga_horaria,
                'fechaInicio', padau.fecha_inicio,
                'fechaFin', padau.fecha_fin,
                'totalGanado', padau.total_ganado,
                'horarios', coalesce(cteh.horario_actividad, '[]':: json)
            )) as actividad_docente
            from declaracion_jurada.psg_actividad_docente_formulario padf 
            left join declaracion_jurada.psg_actividad_docente_administrativa_upea padau
        on(padf.id_actividad_docente_administrativa_upea = padau.id_actividad_docente_administrativa_upea)
            left join cte_horario_ad cteh
        on(cteh.id_actividad_docente_administrativa_upea = padf.id_actividad_docente_administrativa_upea)
            group by padf.id_formulario_declaracion_jurada
            ),
        --HORARIOS ACTIVIDAD ADMINISTRATIVA
        cte_horario_aa as (
            select pha.id_actividad_administrativa_publica_privado, json_agg(json_build_object(
                'horaInicio', ph.hora_inicio,
                'horaFin', ph.hora_fin,
                'dia', pd.dia
            )) as horario_aa
            from declaracion_jurada.psg_horarios_administrativa pha 
             join declaracion_jurada.psg_horarios ph
        on(ph.id_horario = pha.id_horario)
             join declaracion_jurada.psg_dias pd
        on(pd.id_dia = ph.id_dia)
            group by pha.id_actividad_administrativa_publica_privado 
            ),
        --ACTIVIDAD ADMINISTRATIVA
        actividad_administrativa as (
            select paaf.id_formulario_declaracion_jurada, json_agg(json_build_object(
                'nombreInstitucion', paapp.nombre_institucion,
                'nivelCargoOcupacional', paapp.nivel_cargo_ocupacional,
                'actividadPublicaPrivada', paapp.actividad_publica_privada,
                'fechaInicio', paapp.fecha_inicio,
                'fechaFin', paapp.fecha_fin,
                'cargaHoraria', paapp.carga_horaria,
                'totalGanado', paapp.total_ganado,
                'horarios', coalesce(cteha.horario_aa, '[]':: json)
            )) as actividad_administrativa
            from declaracion_jurada.psg_actividad_administrativa_publica_privado paapp 
            right join declaracion_jurada.psg_actividad_administrativa_formulario paaf
        on(paapp.id_actividad_administrativa_publica_privado = paaf.id_actividad_administrativa_publica_privado)
            left join cte_horario_aa cteha
        on(cteha.id_actividad_administrativa_publica_privado = paaf.id_actividad_administrativa_publica_privado)
            group by paaf.id_formulario_declaracion_jurada 
            ),
        --HORARIOS EXTRA UNIVERSITARIA
        cte_horario_actividad_extrauniversitaria as (
            select pheu.id_actividad_extra_universitaria, json_agg(json_build_object(
                'horaInicio', ph.hora_inicio,
                'horaFin', ph.hora_fin,
                'dia', pd.dia
            )) as horario_eu
            from declaracion_jurada.psg_horarios_extra_universitaria pheu
             join declaracion_jurada.psg_horarios ph
        on(ph.id_horario = pheu.id_horario)
             join declaracion_jurada.psg_dias pd
        on(pd.id_dia = ph.id_dia)
            group by pheu.id_actividad_extra_universitaria 
            ),
        --ACTIVIDAD EXTRA UNIVERSITARIA
        actividad_extra as (
            select paef.id_formulario_declaracion_jurada, json_agg(json_build_object(
                'nombreInstitucion', paeu.nombre_institucion,
                'nivelCargoOcupacional', paeu.nivel_cargo_ocupacional,
                'categoriaDocente', paeu.categoria_docente,
                'actividadPublicaPrivada', paeu.actividad_publica_privada,
                'cargaHoraria', paeu.carga_horaria,
                'fechaInicio', paeu.fecha_inicio,
                'fechaFin', paeu.fecha_fin,
                'totalGanado', paeu.total_ganado,
                'horarios', coalesce(cthae.horario_eu, '[]':: json)
            )) as actividad_extrauniversitaria
            from declaracion_jurada.psg_actividad_extra_universitaria paeu
            right join declaracion_jurada.psg_actividad_extra_formulario paef
        on(paeu.id_actividad_extra_universitaria = paef.id_actividad_extra_universitaria)
            left join cte_horario_actividad_extrauniversitaria cthae
        on(paef.id_actividad_extra_universitaria = cthae.id_actividad_extra_universitaria)
            group by paef.id_formulario_declaracion_jurada  
            ),
        profesional_jubilado as (
            select ppjf.id_formulario_declaracion_jurada, json_agg(json_build_object(
                'nombreInstitucion', ppj.nombre_institucion,
                'nivelCargoOcupacional', ppj.nivel_cargo_ocupacional,
                'fechaJubilacion', ppj.fecha_jubilacion,
                'montoTitular', ppj.monto_titular
            )) profesional_jubilado
            from declaracion_jurada.psg_profesional_jubilado_formulario ppjf 
            left join declaracion_jurada.psg_profesional_jubilado ppj
        on(ppjf.id_profesional_jubilado = ppj.id_profesional_jubilado)
            group by ppjf.id_formulario_declaracion_jurada
            )
        --FORMULARIO JSON
            select json_build_object(
            'numeroDeclaracion', concat('DJ-', lpad(pfdj.numero_declaracion:: text, 3, '0'), '-', lpad(extract(month from pfdj.fecha_declaracion):: text, 2, '0'), '-', extract(year from pfdj.fecha_declaracion), '/DPG'),
            'mesDeclaracion', pfdj.mes_declaracion,
            'gestion', pg.gestion,
            'persona', jsonb_build_object(
                'nombresApellidos', concat(pp.nombre, ' ', pp.paterno, ' ', pp.materno,
											case when pp.apellido_casada is not null and length(trim(pp.apellido_casada)) > 0
												then concat(' de ', pp.apellido_casada)												
											end),
                'ci', concat(pp.ci, ' ', pp.expedido),
                'tipoDocumento', pp.tipo_documento,
                'fechaNacimiento', pp.fecha_nacimiento,
                'celular', pp.celular,
                'telefono', pp.telefono,
                'celularReferencia', pp.celular_referencia,
                'correo', pp.email,
                'domicilio', pp.domicilio
            ),
            'sumatoriaTotal', pfdj.sumatoria_total,
            'fechaDeclaracion', pfdj.fecha_declaracion,
            'estado', pfdj.estado,
            'actividadesDocentes', COALESCE(cte_ad.actividad_docente, '[]':: json),
            'actividadesAdministrativa', COALESCE(cte_aa.actividad_administrativa, '[]':: json),
            'actividadesExtra', COALESCE(cte_ae.actividad_extrauniversitaria, '[]':: json),
            'profesionalesJubilados', COALESCE(cte_pj.profesional_jubilado, '[]':: json)
        ) as formularios
        from principal.psg_persona pp 
        left join declaracion_jurada.psg_formulario_declaracion_jurada pfdj
        on(pp.id_persona = pfdj.id_persona)
        left join academico.psg_gestion pg
        on(pfdj.id_gestion = pg.id_gestion)
        left join actividad_docente cte_ad
        on(cte_ad.id_formulario_declaracion_jurada = pfdj.id_formulario_declaracion_jurada)
        left join actividad_administrativa cte_aa
        on(cte_aa.id_formulario_declaracion_jurada = pfdj.id_formulario_declaracion_jurada)
        left join actividad_extra cte_ae
        on(cte_ae.id_formulario_declaracion_jurada = pfdj.id_formulario_declaracion_jurada)
        left join profesional_jubilado cte_pj
        on(cte_pj.id_formulario_declaracion_jurada = pfdj.id_formulario_declaracion_jurada)
        where pp.ci = $1
        and pfdj.id_gestion = $2
        and pfdj.mes_declaracion = $3
            `;
        return await manager.query(consulta, [ci, idGestion, mes]);
    }

    async existeFormulario(uuidFormulario: string): Promise<{ existe: EstadoFormulario | undefined }> {
        const exists = await this.formularioRepository.findOne({
            where: { idFormulario: uuidFormulario },
            select: ['estado']
        })
        return { existe: exists?.estado };
    }

    async updateEstadoFormulario(idFormulario: string, estadoFormulario: string): Promise<void> {
        await this.formularioRepository.manager.createQueryBuilder()
            .update()
            .set({ estado: estadoFormulario })
            .where("id_formulario_declaracion_jurada = :idFormulario", { idFormulario })
            .execute();
    }

    async personaCi(ci: string): Promise<PsgPersona | null> {
        return await this.personaRepository.findOne({
            where: { ci: ci },
            // select: ['idPersona', 'ci', 'celular', 'celularReferencia', 'telefono', 'email']
        });
    }

    async formularioId(idFormulario: string): Promise<PsgFormulario | null> {
        return await this.formularioRepository.findOne({
            where: { idFormulario: idFormulario },
        });
    }

    async actividadDocenteFormularioId(idFormulario: string, fecha: Date): Promise<{ actividadDocente: ActividadDocente[] | null }> {
        const docente = await this.actividadDocenteRepository
            .createQueryBuilder('padau')
            .select([
                'padau.id_actividad_docente_administrativa_upea AS idActividadDocente',
                'padau.dependencia_decanatura_area AS dependenciaDecanaturaArea',
                'padau.carrera_instituto AS carreraInstituto',
                'padau.materia_sigla AS materiaSigla',
                'padau.categoria_docente AS categoriaDocente',
                'padau.cargo AS cargo',
                'padau.carga_horaria AS cargaHoraria',
                'padau.fecha_inicio AS fechaInicio',
                'padau.fecha_fin AS fechaFin',
                'padau.total_ganado AS totalGanado',
            ])
            .addSelect(subQuery => {
                return subQuery
                    .select(`json_agg(
                json_build_object(
                    'horaInicio', ph.hora_inicio,
                    'horaFin', ph.hora_fin,
                    'dia', pd.dia
                )
            )`
                    )
                    .from('psg_horarios_actividad_docente', 'phad')
                    .innerJoin('psg_horarios', 'ph', 'phad.id_horario = ph.id_horario')
                    .innerJoin('psg_dias', 'pd', 'ph.id_dia = pd.id_dia')
                    .where(
                        'phad.id_actividad_docente_administrativa_upea = padau.id_actividad_docente_administrativa_upea'
                    );
            }, 'horarios')
            .innerJoin(
                'psg_actividad_docente_formulario',
                'padf',
                'padf.id_actividad_docente_administrativa_upea = padau.id_actividad_docente_administrativa_upea'
            )
            .where('padf.id_formulario_declaracion_jurada = :idFormulario', { idFormulario })
            .andWhere(':fecha BETWEEN padau.fecha_inicio AND padau.fecha_fin', { fecha })
            .getRawMany();

        return { actividadDocente: docente };
    }


    async actividadAdministrativaFormularioId(idFormulario: string, fecha: Date): Promise<{ actividadAdministrativa: ActividadAdministrativa[] | null }> {
        const adminisrativa = await this.actividadAdministrativaRepository
            .createQueryBuilder('paapp')
            .select([
                'paapp.id_actividad_administrativa_publica_privado as idActividadAdministrativa',
                'paapp.nombre_institucion as nombreInstitucion',
                'paapp.nivel_cargo_ocupacional as nivelCargoOcupacional',
                'paapp.id_actividad_administrativa_publica_privado as actividadPublicaPrivada',
                'paapp.fecha_inicio as fechaInicio',
                'paapp.fecha_fin as fechaFin',
                'paapp.carga_horaria as cargaHoraria',
                'paapp.total_ganado as totalGanado',
            ])
            .addSelect(subQuery => {
                return subQuery
                    .select(`json_agg(
                json_build_object(
                    'horaInicio', ph.hora_inicio,
                    'horaFin', ph.hora_fin,
                    'dia', pd.dia
                ))`
                    ).from('psg_horarios_administrativa', 'pha')
                    .innerJoin('psg_horarios', 'ph', 'pha.id_horario = ph.id_horario')
                    .innerJoin('psg_dias', 'pd', 'ph.id_dia = pd.id_dia')
                    .where('pha.id_actividad_administrativa_publica_privado = paaf.id_actividad_administrativa_publica_privado')
            }, 'horarios')
            .innerJoin('psg_actividad_administrativa_formulario', 'paaf',
                'paapp.id_actividad_administrativa_publica_privado=paaf.id_actividad_administrativa_publica_privado')
            .where('paaf.id_formulario_declaracion_jurada=:idFormulario', { idFormulario })
            .andWhere(':fecha between paapp.fecha_inicio and paapp.fecha_fin', { fecha })
            .getRawMany();
        return { actividadAdministrativa: adminisrativa };
    }


    async actividadExtraFormularioId(idFormulario: string, fecha: Date): Promise<{ actividadExtra: ActividadExtra[] | null }> {
        const extra = await this.actividadExtraRepository
            .createQueryBuilder('paeu').
            select([
                'paeu.id_actividad_extra_universitaria as idActividadExtraUniversitaria',
                'paeu.nombre_institucion as nombreInstitucion',
                'paeu.nivel_cargo_ocupacional as nivelCargoOcupacional',
                'paeu.categoria_docente as categoriaDocente',
                'paeu.actividad_publica_privada as actividadPublicaPrivada',
                'paeu.carga_horaria as cargaHoraria',
                'paeu.fecha_inicio as fechaInicio',
                'paeu.fecha_fin as fechaFin',
                'paeu.total_ganado as totalGanado',
            ]).addSelect(subQuery => {
                return subQuery
                    .select(`json_agg(
                    json_build_object(
                        'horaInicio', ph.hora_inicio,
                        'horaFin', ph.hora_fin,
                        'dia', pd.dia
                    ))`
                    ).from('psg_horarios_extra_universitaria', 'pheu')
                    .innerJoin('psg_horarios', 'ph', 'pheu.id_horario = ph.id_horario')
                    .innerJoin('psg_dias', 'pd', 'ph.id_dia = pd.id_dia')
                    .where('pheu.id_actividad_extra_universitaria = paeu.id_actividad_extra_universitaria')
            }, 'horarios')
            .innerJoin('psg_actividad_extra_formulario', 'paef', 'paeu.id_actividad_extra_universitaria= paef.id_actividad_extra_universitaria')
            .where('paef.id_formulario_declaracion_jurada = :idFormulario', { idFormulario })
            .andWhere(':fecha between  paeu.fecha_inicio and paeu.fecha_fin', { fecha })
            .getRawMany();
        return { actividadExtra: extra };
    }

    async profesionalJubiladoFormularioId(idFormulario: string): Promise<{ profesionalJubilado: ProfesionalJubilado[] | null }> {
        const jubilado = await this.profesionalJubiladoRepository
            .createQueryBuilder('ppj').
            select([
                'ppj.id_profesional_jubilado as idProfesionalJubilado',
                'ppj.nombre_institucion as nombreInstitucion',
                'ppj.nivel_cargo_ocupacional as nivelCargoOcupacional',
                'ppj.fecha_jubilacion as fechaJubilacion',
                'ppj.monto_titular as montoTitular'
            ])
            .innerJoin('psg_profesional_jubilado_formulario', 'ppjf', 'ppjf.id_profesional_jubilado =ppj.id_profesional_jubilado')
            .where('ppjf.id_formulario_declaracion_jurada =:idFormulario', { idFormulario })
            .getRawMany();
        return { profesionalJubilado: jubilado };
    }

    async PersonaCiformulario(ciPersona: string): Promise<PersonaFormulario> {
        const personaFormulario = await this.personaRepository
            .createQueryBuilder('pp')
            .select([
                `concat(pp.nombre, ' ',pp.paterno, ' ',pp.materno,
				case when pp.apellido_casada is not null and length(trim(pp.apellido_casada)) > 0
					then concat(' de ', pp.apellido_casada)												
				end) as "nombresApellidos",
				concat(pp.ci,' ',pp.expedido) as ci,
				pp."tipo_documento" as "tipoDocumento",
				pp."fecha_nacimiento" as "fechaNacimiento",
				pp.celular,
				pp.telefono,
				pp."celular_referencia" as "celularReferencia",
				pp."email" as "correo",
				pp.domicilio,
				case 
					when pfdj.id_formulario_declaracion_jurada is null
					then json_build_object('mensaje', 'NO TIENE DECLARACIÓN JURADA')			
				else
					json_build_object(
					'idFormularioDeclaracionJurada', pfdj.id_formulario_declaracion_jurada,
					'numeroDeclaracion', pfdj.numero_declaracion,
					'mesDeclaracion', pfdj.mes_declaracion,
					'idGestion', pfdj.id_gestion,
					'sumatoriaTotal', pfdj.sumatoria_total,
					'fechaDeclaracion', pfdj.fecha_declaracion,
					'estado', pfdj.estado
					) 
				end as "declaracionJurada"`
            ])
            .leftJoin('psg_formulario_declaracion_jurada', 'pfdj', 'pfdj.id_persona=pp.id_persona')
            .where('pp.ci = :ci', { ci: ciPersona })
            .orderBy('pfdj.numero_declaracion', 'DESC')
            .getRawOne();
        return personaFormulario;
    }


    // todo: en observacion
    async formularioPersonaCi(ciPersona: string): Promise<{ formulario: FormularioInterface }> {
        const formulario = await this.formularioRepository
            .createQueryBuilder('pfdj')
            .select([
                `pfdj."id_formulario_declaracion_jurada" AS "idFormularioDeclaracionJurada"`,
                `pfdj."numero_declaracion" AS "numeroDeclaracion"`,
                `pfdj."mes_declaracion" AS "mesDeclaracion"`,
                `pfdj."id_gestion" AS "idGestion"`,
                `json_build_object(
                        'nombresApellidos', concat(pp.nombre, ' ', pp.paterno, ' ', pp.materno,
											case when pp.apellido_casada is not null and length(trim(pp.apellido_casada)) > 0
												then concat(' de ', pp.apellido_casada)												
											end),
                        'ci', concat(pp.ci, ' ', pp.expedido),
                        'tipoDocumento', pp.tipo_documento,
                        'fechaNacimiento', pp.fecha_nacimiento,
                        'celular', pp.celular,
                        'telefono', pp.telefono,
                        'celularReferencia', pp.celular_referencia,
                        'correo', pp.email,
                        'domicilio', pp.domicilio
                    ) AS persona `,
                `pfdj."sumatoria_total" AS "sumatoriaTotal"`,
                `pfdj."fecha_declaracion" AS "fechaDeclaracion"`,
                `pfdj."estado" AS "estado"`
            ])
            .leftJoin('psg_persona', 'pp', 'pfdj.id_persona=pp.id_persona')
            .where('pp.ci = :ci', { ci: ciPersona })
            .orderBy('pfdj.numero_declaracion', 'DESC')
            .getRawOne();
        return { formulario: formulario };
    }
}