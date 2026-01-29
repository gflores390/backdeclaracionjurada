import { PsgFormulario } from "src/declaracion-jurada/entities/psg_formulario.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('psg_gestion', { schema: 'academico' })
export class PsgGestion {

    @PrimaryGeneratedColumn({ name: 'id_gestion' })
    idGestion: number;

    @Column({ name: 'gestion', nullable: true })
    gestion: number;

    @Column({ name: 'fecha_inicio_gestion', nullable: true })
    fechaInicioGestion: Date;

    @Column({ name: 'fecha_fin_gestion', nullable: true })
    fechaFinGestion: Date;

    @Column({ name: 'descripcion_gestion', type: 'varchar', length: 100, nullable: true })
    descripcionGestion: string;

    @Column({ name: 'estado_gestion', type: 'varchar', length: 10, nullable: true })
    estadoGestion: string;

    @Column({ name: 'plantilla_matricula', type: 'varchar', length: 256, nullable: true })
    plantillaMatricula: string;

    @OneToMany(() => PsgFormulario, (formulario) => formulario.idGestion)
    idFormulario: PsgFormulario[];
}