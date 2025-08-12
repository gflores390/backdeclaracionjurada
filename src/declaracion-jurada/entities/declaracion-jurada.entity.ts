import { Column, Entity, ObjectIdColumn } from "typeorm";
import { ObjectId } from "mongodb";

class DocumentoIdentidad {
    @Column()
    tipo: string;
    @Column()
    numero: string;
    @Column()
    expedido: string;
};


class Direccion {
    @Column()
    zona: string;
    @Column()
    urbanizacion: string;
    @Column()
    avenida: string;
    @Column()
    calle: string;
    @Column()
    numeroDomicilio: string;
};

class DatosPersonales {
    @Column(type => DocumentoIdentidad)
    documentoIdentidad: DocumentoIdentidad;
    @Column()
    nombres: string;
    @Column()
    paterno: string;
    @Column()
    materno: string;
    @Column()
    apellidoCasada: string;
    @Column()
    fechaNacimiento: Date;
    @Column(type => Direccion)
    direccion: Direccion;
    @Column()
    telefonoDomicilio: string;
    @Column()
    celular: string;
    @Column({ unique: true })
    correoElectronico: string;
};

class Data {
    @Column()
    dependenciaDecanaturaArea: string;
    @Column()
    carreraInstituto: string;
    @Column()
    materiaCargo: string;
    @Column()
    categoriaDocenteAdministrativo: string;
    @Column()
    cargaHoraria: string;
    @Column()
    dias: string;
    @Column()
    horasHorarios: string;
    @Column()
    totalGanadoBs: string;
}
class ActividadDocenteAdministrativa {
    @Column(type => Data)
    data: Data;
    @Column()
    bonoDeAntiguedad: string;
    @Column()
    totalGanadoTotalBs: string;
}

class ActividadExtraUniversitaria {
    @Column()
    nombreInstitucion: string;
    @Column()
    nivelCargoOcupacional: string;
    @Column()
    actividadPublicaPrivada: string;
    @Column()
    modalidadContrato: string;
    @Column()
    diasHorarioFunciones: string;
    @Column()
    cargaHoraria: string;
    @Column()
    totalGanado: string;
}

class ActividadAdministrativa {
    @Column()
    nombreInstitucion: string;
    @Column()
    nivelCargoOcupacional: string;
    @Column()
    actividadPublicaPrivada: string;
    @Column()
    modalidadContrato: string;
    @Column()
    diasHorarioFunciones: string;
    @Column()
    cargaHoraria: string;
    @Column()
    totalGanado: string;
}

class ProfesionalJubilado {
    @Column()
    nombreInstitucion: string;
    @Column()
    nivelCargo: string;
    @Column()
    fechaDeJubilacion: Date;
    @Column()
    montoTitular: string;
}

class OtraInformacionAdecuacion {
    @Column()
    descripcionAdecuacionSalarial: string;
    @Column()
    institucion: string;
    @Column()
    documentoRespaldo: string;
    @Column()
    montoDescuento: string;
}

class Formulario {
    @Column()
    formulario: string;
    @Column()
    usuario: string;
    @Column()
    fecha: Date;
}

@Entity()
export class DeclaracionJurada {

    @ObjectIdColumn()
    id: ObjectId;
    @Column()
    datosPersonales: DatosPersonales;
    @Column()
    actividadDocenteAdministrativa: ActividadDocenteAdministrativa[];
    @Column()
    actividadExtraUniversitaria: ActividadExtraUniversitaria[];
    @Column()
    actividadAdministrativa: ActividadAdministrativa[];
    @Column()
    profesionalJubilado: ProfesionalJubilado[];
    @Column()
    otraInformacion: OtraInformacionAdecuacion[];
    @Column()
    formulario: Formulario;

}
