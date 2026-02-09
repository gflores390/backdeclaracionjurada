import { BeforeInsert, BeforeUpdate, Column, Entity, OneToMany, PrimaryColumn } from "typeorm";
import { PsgHorario } from "src/declaracion-jurada/entities";

@Entity('psg_dias', { schema: 'declaracion_jurada' })
export class PsgDias {
    @PrimaryColumn()
    id_dia: number;

    @Column('varchar', { name: 'dia', length: 10 })
    dia: string;

    @Column('varchar', { name: 'nombre_corto', length: 3 })
    nombreCorto: string;

    @Column({ name: 'dia_laboral', type: 'boolean' })
    diaLaboral: boolean;

    @OneToMany(() => PsgHorario, (horario) => horario.idDia)
    idHorarios: PsgHorario[];

    @BeforeInsert()
    @BeforeUpdate()
    validacionEntidad() {
        this.dia = this.dia.toUpperCase().trim();
        this.nombreCorto = this.nombreCorto.toUpperCase().trim();
    }
}