import { BeforeInsert, BeforeUpdate, Check, Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { PsgFormulario, PsgHorario } from "src/declaracion-jurada/entities";

@Entity('psg_actividad_extra_universitaria', { schema: 'declaracion_jurada' })
export class PsgActividadExtraUniversitaria {

    @PrimaryGeneratedColumn({ name: 'id_actividad_extra_universitaria' })
    idActividadExtraUniversitaria: number;

    @Column({ name: 'nombre_institucion' })
    nombreInstitucion: string;

    @Column({ name: 'nivel_cargo_ocupacional' })
    nivelCargoOcupacional: string;

    @Column({ name: 'categoria_docente' })
    categoriaDocente: string;

    @Column({ name: 'actividad_publica_privada' })
    actividadPublicaPrivada: string;

    @Column({ name: 'carga_horaria' })
    cargaHoraria: number;

    @Column({ name: 'fecha_inicio' })
    fechaInicio: Date;

    @Column({ name: 'fecha_fin' })
    fechaFin: Date;

    @Column({ name: 'total_ganado', type: 'decimal', precision: 10, scale: 2 })
    @Check(`"total_ganado" >= 0`)
    totalGanado: number;

    @ManyToMany(() => PsgHorario)
    @JoinTable({
        name: 'psg_horarios_extra_universitaria',
        joinColumn: { name: 'id_actividad_extra_universitaria', referencedColumnName: 'idActividadExtraUniversitaria' },
        inverseJoinColumn: { name: 'id_horario', referencedColumnName: 'idHorario' }
    })
    horarios: PsgHorario[];

    @ManyToMany(() => PsgFormulario)
    @JoinTable({
        name: 'psg_actividad_extra_formulario',
        joinColumn: { name: 'id_actividad_extra_universitaria', referencedColumnName: 'idActividadExtraUniversitaria' },
        inverseJoinColumn: { name: 'id_formulario_declaracion_jurada', referencedColumnName: 'idFormulario' }
    })
    idFormulario: PsgFormulario[];

    @BeforeInsert()
    @BeforeUpdate()
    validacionEntidad() {
        if (this.fechaFin < this.fechaInicio) {
            throw new Error('La fecha de fin no puede ser anterior a la fecha de inicio.');
        }
        this.nombreInstitucion = this.nombreInstitucion.toUpperCase().trim();
        this.nivelCargoOcupacional = this.nivelCargoOcupacional.toUpperCase().trim();
        this.categoriaDocente = this.categoriaDocente.toUpperCase().trim();
        this.actividadPublicaPrivada = this.actividadPublicaPrivada.toUpperCase().trim();
    }
}