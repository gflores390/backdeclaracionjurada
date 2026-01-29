import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('psg_unidad_academica', {
    schema: 'academico'
})
export class PsgUnidadAcademica {
    @PrimaryGeneratedColumn({
        name: 'id_unidad_academica'
    })
    idUnidadAcademica: number;

    @Column({
        type: 'text',
        name: 'nombre_unidad_academica',
        nullable: true
    })
    nombreUnidadAcademica: string;

    @Column({
        type: 'text',
        nullable: true
    })
    abreviatura: string;

    @Column({
        type: 'text',
        name: 'tipo_unidad_academica',
        nullable: true
    })
    tipoUnidadAcademica: string;

    @Column({
        type: 'text',
        name: 'sede_unidad_academica',
        nullable: true
    })
    sedeUnidadAcademica: string;

    @Column({
        type: 'text',
        name: 'categoria_unidad_academica',
        nullable: true
    })
    categoriaUnidadAcademica: string;

    @Column({
        type: 'text',
        name: 'estado_unidad_academica',
        nullable: true
    })
    estadoUnidadAcademica: string;
}
