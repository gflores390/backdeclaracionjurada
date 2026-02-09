import { BeforeInsert, BeforeUpdate, Check, Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { PsgFormulario, PsgHorario } from "src/declaracion-jurada/entities";

@Entity('psg_actividad_docente_administrativa_upea', { schema: 'declaracion_jurada' })
export class PsgActividadDocente {
    @PrimaryGeneratedColumn({ name: 'id_actividad_docente_administrativa_upea' })
    idActividadDocente: number;

    @Column({ name: 'dependencia_decanatura_area' })
    dependenciaDecanaturaArea: string;

    @Column({ name: 'carrera_instituto' })
    carreraInstituto: string;

    @Column({ name: 'materia_sigla' })
    materiaSigla: string;

    @Column({ name: 'categoria_docente' })
    categoriaDocente: string;

    @Column({ name: 'cargo' })
    cargo: string;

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
        name: 'psg_horarios_actividad_docente',
        joinColumn: { name: 'id_actividad_docente_administrativa_upea', referencedColumnName: 'idActividadDocente' },
        inverseJoinColumn: { name: 'id_horario', referencedColumnName: 'idHorario' }
    })
    horarios: PsgHorario[];

    @ManyToMany(() => PsgFormulario)
    @JoinTable({
        name: 'psg_actividad_docente_formulario',
        joinColumn: { name: 'id_actividad_docente_administrativa_upea', referencedColumnName: 'idActividadDocente' },
        inverseJoinColumn: { name: 'id_formulario_declaracion_jurada', referencedColumnName: 'idFormulario' }
    })
    idFormulario: PsgFormulario[];

    @BeforeInsert()
    @BeforeUpdate()
    validacionEntidad() {
        if (this.fechaFin < this.fechaInicio) {
            throw new Error('La fecha de fin no puede ser anterior a la fecha de inicio.');
        }
        this.dependenciaDecanaturaArea = this.dependenciaDecanaturaArea.toUpperCase().trim();
        this.carreraInstituto = this.carreraInstituto.toUpperCase().trim();
        this.materiaSigla = this.materiaSigla.toUpperCase().trim();
        this.categoriaDocente = this.categoriaDocente.toUpperCase().trim();
        this.cargo = this.cargo.toUpperCase().trim();
    }

}