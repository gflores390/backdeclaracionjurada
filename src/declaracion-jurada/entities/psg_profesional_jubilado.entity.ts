import { BeforeInsert, BeforeUpdate, Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { PsgFormulario } from "./psg_formulario.entity";

@Entity('psg_profesional_jubilado', { schema: 'declaracion_jurada' })
export class PsgProfesionalJubilado {
    @PrimaryGeneratedColumn({
        name: 'id_profesional_jubilado'
    })
    idProfesionalJubilado: number;

    @Column({ name: 'nombre_institucion' })
    nombreInstitucion: string;

    @Column({ name: 'nivel_cargo_ocupacional' })
    nivelCargoOcupacional: string;

    @Column({ name: 'fecha_jubilacion' })
    fechaJubilacion: Date;

    @Column({ name: 'monto_titular', type: 'decimal', precision: 10, scale: 2 })
    montoTitular: number;

    @ManyToMany(() => PsgFormulario)
    @JoinTable({
        name: 'psg_profesional_jubilado_formulario',
        joinColumn: { name: 'id_profesional_jubilado', referencedColumnName: 'idProfesionalJubilado' },
        inverseJoinColumn: { name: 'id_formulario_declaracion_jurada', referencedColumnName: 'idFormulario' }
    })
    idFormulario: PsgFormulario[];
    @BeforeInsert()
    @BeforeUpdate()
    validacionEntidad() {
        this.nombreInstitucion = this.nombreInstitucion.toUpperCase().trim();
        this.nivelCargoOcupacional = this.nivelCargoOcupacional.toUpperCase().trim();
    }
}