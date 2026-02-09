import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { PsgDias } from "./index";
import { PsgActividadAdministrativaPublicaPrivado, PsgActividadDocente, PsgActividadExtraUniversitaria } from "src/declaracion-jurada/entities";

@Entity('psg_horarios', { schema: 'declaracion_jurada' })
export class PsgHorario {

    @PrimaryGeneratedColumn({ name: 'id_horario' })
    idHorario: number;

    @ManyToOne(() => PsgDias, (dias) => dias.idHorarios, { cascade: true })
    @JoinColumn({ name: 'id_dia' })
    idDia: PsgDias;

    @Column({ name: 'hora_inicio', type: 'time' })
    horaInicio: Date;

    @Column({ name: 'hora_fin', type: 'time' })
    horaFin: Date;

    @ManyToMany(() => PsgActividadDocente, actividad => actividad.horarios)
    actividadesDocentes: PsgActividadDocente[];

    @ManyToMany(() => PsgActividadExtraUniversitaria, actividad => actividad.horarios)
    actividadesExtraUniversitaria: PsgActividadExtraUniversitaria[];

    @ManyToMany(() => PsgActividadAdministrativaPublicaPrivado, actividad => actividad.horarios)
    actividadesAdministrativa: PsgActividadAdministrativaPublicaPrivado[];
}
