import { PsgPersona } from "src/psg_persona/entities/psg_persona.entity";
import { PsgGestion } from "src/psg_unidad_academica/entities";
import { BeforeInsert, BeforeUpdate, Check, Column, Entity, JoinColumn, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { PsgActividadAdministrativaPublicaPrivado, PsgActividadDocente, PsgActividadExtraUniversitaria, PsgProfesionalJubilado } from "src/declaracion-jurada/entities";

@Entity('psg_formulario_declaracion_jurada', { schema: 'declaracion_jurada' })
export class PsgFormulario {
    @PrimaryGeneratedColumn('uuid', {
        name: 'id_formulario_declaracion_jurada'
    })
    idFormulario: string;

    @Column({ name: 'numero_declaracion' })
    numeroDeclaracion: number;

    @Column({ name: 'mes_declaracion' })
    mesDeclaracion: string;

    @ManyToOne(() => PsgGestion, (gestion) => gestion.idFormulario)
    @JoinColumn({ name: 'id_gestion' })
    idGestion: PsgGestion;

    @ManyToOne(() => PsgPersona, (persona) => persona.idFormulario)
    @JoinColumn({ name: 'id_persona' })
    idPersona: PsgPersona;

    @Column({ name: 'sumatoria_total', type: 'decimal', precision: 10, scale: 2 })
    @Check(`"sumatoria_total" >= 0`)
    sumatoriaTotal: number;

    @Column({ name: 'fecha_declaracion', type: 'timestamp' })
    fechaDeclaracion: Date;

    @Column({ name: 'estado', type: 'varchar', length: 10 })
    @Check(`"estado" IN ('ANULADO', 'ASIGNADO', 'REGISTRADO', 'PRELLENADO')`)
    estado: EstadoFormulario;

    @ManyToMany(() => PsgActividadDocente, formulario => formulario.idFormulario)
    idActividadDocenteFK: PsgActividadDocente[];

    @ManyToMany(() => PsgActividadExtraUniversitaria, formulario => formulario.idFormulario)
    idActividadExtraFK: PsgActividadExtraUniversitaria[];

    @ManyToMany(() => PsgActividadExtraUniversitaria, formulario => formulario.idFormulario)
    idActividadAdministrativaFK: PsgActividadAdministrativaPublicaPrivado[];

    @ManyToMany(() => PsgProfesionalJubilado, formulario => formulario.idFormulario)
    idProfesionalJubiladoFK: PsgProfesionalJubilado[];

    @BeforeInsert()
    @BeforeUpdate()
    validacionEntidad() {
        this.mesDeclaracion = this.mesDeclaracion.toUpperCase().trim();
    }
}

enum EstadoFormulario {
    ANULADO = 'ANULADO',
    ASIGNADO = 'ASIGNADO',
    REGISTRADO = 'REGISTRADO',
    PRELLENADO = 'PRELLENADO'
}