import { PsgFormulario } from "src/declaracion-jurada/entities/psg_formulario.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm"

@Entity('psg_persona', { schema: 'principal' })
export class PsgPersona {
    @PrimaryGeneratedColumn({ name: 'id_persona' })
    idPersona: number;

    @Column({ name: 'id_persona_u', nullable: true })
    idPersonaU: number;

    @Column({ name: 'ci' })
    ci: string;

    @Column({ name: 'expedido', type: 'varchar', length: 5, nullable: true })
    expedido: string;

    @Column({ name: 'tipo_documento', type: 'varchar', length: 5, nullable: true })
    tipo_documento: string;

    @Column({ name: 'nombre', type: 'varchar', length: 50, })
    nombre: string;

    @Column({ name: 'paterno', type: 'varchar', length: 50, nullable: true })
    paterno: string;

    @Column({ name: 'materno', type: 'varchar', length: 50, nullable: true })
    materno: string;

    @Column({ name: 'fecha_nacimiento', nullable: true, type: 'date' })
    fecha_nacimiento: Date

    @Column({ name: 'genero', type: 'varchar', length: 12, nullable: true })
    genero: string;

    @Column({ name: 'estado_civil', type: 'varchar', length: 13, nullable: true })
    estado_civil: string;

    @Column({ name: 'id_pais_nacionalidad', nullable: true })
    id_pais: number;

    @Column({ name: 'domicilio', type: 'varchar', length: 200, nullable: true })
    domicilio: string;

    @Column({ name: 'lugar_nacimiento', type: 'varchar', length: 100, nullable: true })
    lugarNacimiento: string;

    @Column({ name: 'imagen_nacimiento', type: 'varchar', length: 60, nullable: true })
    imagenPersona: string;

    @Column({ name: 'email', type: 'varchar', length: 50, nullable: true })
    email: string;

    @Column({ name: 'oficio_trabajo', type: 'varchar', length: 50, nullable: true })
    oficioTrabajo: string;

    @Column({ name: 'telefono', nullable: true })
    telefono: string;

    @Column({ name: 'celular', nullable: true })
    celular: string;

    @Column({ name: 'id_caja_salud', nullable: true })
    idCajaSalud: number;

    @Column({ name: 'caja_salud_fecha_afiliacion', nullable: true, type: 'date' })
    fechaAfiliacionCajaSalud: Date;

    @Column({ name: 'caja_salud_numero_asegurado', type: 'varchar', length: 255, nullable: true })
    cajaSaludNumero: string;

    @Column({ name: 'id_afp', nullable: true })
    idAfp: number;

    @Column({ name: 'afp_numero_nua', type: 'varchar', length: 45, nullable: true })
    afpNumeroNua: string;

    @Column({ name: 'id_banco', nullable: true })
    idBanco: number;

    @Column({ name: 'numero_cuenta_bancaria', nullable: true })
    numeroCuentaBancaria: number;

    @Column({ name: 'id_usuario', nullable: true })
    idUsuario: number;

    @Column({ name: 'fecha_registro_persona', type: 'timestamp' })
    fechaRegistroPersona: Date;

    @Column({ name: 'estado_persona', type: 'varchar', length: 10, nullable: true })
    estadoPersona: string;

    @Column({ name: 'apellido_casada', nullable: true, type: 'varchar', length: 100 })
    apellidoCasada: string;

    @Column({ name: 'fecha_confirmacion', nullable: true, type: 'date' })
    fechaConfirmacion: Date;

    @Column({ name: 'con_materno', nullable: true, type: 'boolean' })
    conMaterno: boolean;

    @Column({ name: 'id_usuario_confirma_persona', nullable: true })
    idUsuarioConfirmaPersona: number;

    @Column({ name: 'fecha_verificacion_persona', nullable: true, type: 'timestamp' })
    fechaVerificacionPersona: Date;

    @Column({ name: 'id_usuario_verifica_persona', nullable: true })
    idUsuarioVerificaPersona: number;

    @Column({ name: 'celular_referencia', nullable: true, type: 'varchar', length: 15 })
    celularReferencia: string;

    @Column({ name: 'nro_libreta_servicio_militar', nullable: true, type: 'varchar', length: 32 })
    nroLibretaServicioMilitar: string;

    @OneToMany(() => PsgFormulario, (formulario) => formulario.idPersona)
    idFormulario: PsgFormulario[];
}
