import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('psg_unidad_academica', {
    schema: 'academico'
})
export class PsgUnidadAcademica {
    @PrimaryGeneratedColumn({
        name: 'id_unidad_academica'
    })
    id_unidad_academica: number;

    @Column({
        type: 'text',
        name: 'nombre_unidad_academica'
    })
    nombre_unidad_academica: string;

    @Column({
        type: 'text'
    })
    abreviatura: string;

    @Column({
        type: 'text',
        name: 'tipo_unidad_academica'
    })
    tipo_unidad_academica: string;

    @Column({
        type: 'text',
        name: 'sede_unidad_academica'
    })
    sede_unidad_academica: string;

    @Column({
        type: 'text',
        name: 'categoria_unidad_academica'
    })
    categoria_unidad_academica: string;

    @Column({
        type: 'text',
        name: 'estado_unidad_academica'
    })
    estado_unidad_academica: string;
}
