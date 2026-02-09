import { BeforeInsert, BeforeUpdate, Check, Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { PsgFormulario, PsgHorario } from "src/declaracion-jurada/entities";

@Entity('psg_actividad_administrativa_publica_privado', { schema: 'declaracion_jurada' })
export class PsgActividadAdministrativaPublicaPrivado {
    @PrimaryGeneratedColumn({ name: 'id_actividad_administrativa_publica_privado' })
    idActividadAdministrativa: number;

    @Column({ name: 'nombre_institucion' })
    nombreInstitucion: string;

    @Column({ name: 'nivel_cargo_ocupacional' })
    nivelCargoOcupacional: string;

    @Column({ name: 'actividad_publica_privada' })
    actividadPublicaPrivada: string;

    @Column({ name: 'fecha_inicio' })
    fechaInicio: Date;

    @Column({ name: 'fecha_fin' })
    fechaFin: Date;

    @Column({ name: 'carga_horaria' })
    cargaHoraria: number;

    @Column({ name: 'total_ganado', type: 'decimal', precision: 10, scale: 2 })
    @Check(`"total_ganado" >= 0`)
    totalGanado: number;

    @ManyToMany(() => PsgHorario)
    @JoinTable({
        name: 'psg_horarios_administrativa',
        joinColumn: { name: 'id_actividad_administrativa_publica_privado', referencedColumnName: 'idActividadAdministrativa' },
        inverseJoinColumn: { name: 'id_horario', referencedColumnName: 'idHorario' }
    })
    horarios: PsgHorario[];

    @ManyToMany(() => PsgFormulario)
    @JoinTable({
        name: 'psg_actividad_administrativa_formulario',
        joinColumn: { name: 'id_actividad_administrativa_publica_privado', referencedColumnName: 'idActividadAdministrativa' },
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
        this.actividadPublicaPrivada = this.actividadPublicaPrivada.toUpperCase().trim();
    }
}