import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema({ _id: false })
class DocumentoIdentidad {
    @Prop({ required: true })
    tipo: string;
    @Prop({ required: true })
    numero: string;
    @Prop()
    expedido?: string;
};

const DocumentoIdentidadSchema = SchemaFactory.createForClass(DocumentoIdentidad);

@Schema({ _id: false })
class Direccion {
    @Prop()
    zona?: string;
    @Prop()
    urbanizacion?: string;
    @Prop()
    avenida?: string;
    @Prop()
    calle?: string;
    @Prop()
    numeroDomicilio?: string;
};

const DireccionSchema = SchemaFactory.createForClass(Direccion);

@Schema({ _id: false })
class DatosPersonales {
    @Prop(type => DocumentoIdentidadSchema)
    documentoIdentidad: DocumentoIdentidad;
    @Prop({ required: true })
    nombres: string;
    @Prop()
    paterno?: string;
    @Prop()
    materno?: string;
    @Prop()
    apellidoCasada?: string;
    @Prop({ required: true })
    fechaNacimiento: Date;
    @Prop(type => DireccionSchema)
    direccion: Direccion;
    @Prop()
    telefonoDomicilio?: string;
    @Prop({ required: true })
    celular: string;
    @Prop({ unique: true, required: true })
    correoElectronico: string;
};


const DatosPersonalesSchema = SchemaFactory.createForClass(DatosPersonales);

@Schema({ _id: false })
class Data {
    @Prop()
    dependenciaDecanaturaArea?: string;
    @Prop()
    carreraInstituto?: string;
    @Prop()
    materiaCargo?: string;
    @Prop()
    categoriaDocenteAdministrativo?: string;
    @Prop()
    cargaHoraria?: string;
    @Prop()
    dias?: string;
    @Prop()
    horasHorarios?: string;
    @Prop({ type: Number, default: 0 })
    totalGanadoBs?: number;
}
const DataSchema = SchemaFactory.createForClass(Data);

@Schema({ _id: false })
class ActividadDocenteAdministrativa {
    @Prop(type => DataSchema)
    data: Data;
    @Prop({ type: Number, default: 0 })
    bonoDeAntiguedad?: number;
    @Prop({ type: Number, default: 0 })
    totalGanadoTotalBs?: number;
}
const ActividadDocenteAdministrativaSchema = SchemaFactory.createForClass(ActividadDocenteAdministrativa);

@Schema({ _id: false })
class ActividadExtraUniversitaria {
    @Prop()
    nombreInstitucion?: string;
    @Prop()
    nivelCargoOcupacional?: string;
    @Prop()
    actividadPublicaPrivada?: string;
    @Prop()
    diasLaborales?: string;
    @Prop()
    tiempoCompletoCargaHoraria?: string;
    @Prop({ type: Number, default: 0 })
    totalGanado?: number;
}
const ActividadExtraUniversitariaSchema = SchemaFactory.createForClass(ActividadExtraUniversitaria);

@Schema({ _id: false })
class ActividadAdministrativa {
    @Prop()
    nombreInstitucion?: string;
    @Prop()
    nivelCargoOcupacional?: string;
    @Prop()
    actividadPublicaPrivada?: string;
    @Prop()
    modalidadContrato?: string;
    @Prop()
    diasHorarioFunciones?: string;
    @Prop()
    cargaHoraria?: string;
    @Prop({ type: Number, default: 0 })
    totalGanado?: number;
}
const ActividadAdministrativaSchema = SchemaFactory.createForClass(ActividadAdministrativa);

@Schema({ _id: false })
class ProfesionalJubilado {
    @Prop()
    nombreInstitucion?: string;
    @Prop()
    nivelCargo?: string;
    @Prop()
    fechaDeJubilacion?: Date;
    @Prop({ type: Number, default: 0 })
    montoTitular?: number;
}
const ProfesionalJubiladoSchema = SchemaFactory.createForClass(ProfesionalJubilado);

@Schema({ _id: false })
class OtraInformacionAdecuacion {
    @Prop()
    descripcionAdecuacionSalarial?: string;
    @Prop()
    institucion?: string;
    @Prop()
    documentoRespaldo?: string;
    @Prop({ type: Number, default: 0 })
    montoDescuento?: number;
}
const OtraInformacionAdecuacionSchema = SchemaFactory.createForClass(OtraInformacionAdecuacion);

@Schema({ _id: false })
class CompatibilidadSumatoria {
    @Prop()
    CompatibilidadHorario?: string;
    @Prop()
    CompatibilidadCargaHorario?: string;
    @Prop()
    CompatibilidadSalarial?: string;
    @Prop({ type: Number, default: 0 })
    sumatoriaTotal?: number;
}
const CompatibilidadSumatoriaSchema = SchemaFactory.createForClass(CompatibilidadSumatoria);


@Schema({ _id: false })
class Formulario {
    @Prop()
    formulario: string;
    @Prop()
    usuario: string;
    @Prop()
    fecha: Date;
}
const FormularioSchema = SchemaFactory.createForClass(Formulario);

@Schema({ collection: 'declaracion_jurada' })
export class DeclaracionJurada extends Document {
    @Prop({ type: DatosPersonalesSchema, _id: false })
    datosPersonales: DatosPersonales;
    @Prop({ type: [ActividadDocenteAdministrativaSchema], _id: false })
    actividadDocenteAdministrativa: ActividadDocenteAdministrativa[];
    @Prop({ type: [ActividadExtraUniversitariaSchema], _id: false })
    actividadExtraUniversitaria: ActividadExtraUniversitaria[];
    @Prop({ type: [ActividadAdministrativaSchema], _id: false })
    actividadAdministrativa: ActividadAdministrativa[];
    @Prop({ type: [ProfesionalJubiladoSchema], _id: false })
    profesionalJubilado: ProfesionalJubilado[];
    @Prop({ type: [OtraInformacionAdecuacionSchema], _id: false })
    otraInformacion: OtraInformacionAdecuacion[];
    @Prop({ type: [CompatibilidadSumatoriaSchema], _id: false })
    compatibilidadSumatoria: CompatibilidadSumatoria[];
    @Prop({ type: FormularioSchema, _id: false })
    formulario: Formulario;
}

export const DeclaracionJuradaSchema = SchemaFactory.createForClass(DeclaracionJurada);

// para  las mayusculas
// Middleware pre-save
// Lista de exclusión
const EXCLUDE_FIELDS = ['correoElectronico', 'email', 'otraPropiedadQueNoQuieres'];

// pre-save
DeclaracionJuradaSchema.pre('save', function (next) {
    toUpperCaseRecursive(this, EXCLUDE_FIELDS);
    next();
});

// pre-findOneAndUpdate (cubre también findByIdAndUpdate)
DeclaracionJuradaSchema.pre('findOneAndUpdate', function (next) {
    transformUpdate(this.getUpdate());
    next();
});

// pre-updateOne
DeclaracionJuradaSchema.pre('updateOne', function (next) {
    transformUpdate(this.getUpdate());
    next();
});

// pre-updateMany
DeclaracionJuradaSchema.pre('updateMany', function (next) {
    transformUpdate(this.getUpdate());
    next();
});

// Función para transformar update
function transformUpdate(update: any) {
    if (!update) return;

    if ('$set' in update && typeof update['$set'] === 'object') {
        toUpperCaseRecursive(update['$set'], EXCLUDE_FIELDS);
    } else if (typeof update === 'object' && !Array.isArray(update)) {
        toUpperCaseRecursive(update, EXCLUDE_FIELDS);
    }
}

// Función recursiva para mayúsculas con exclusión
function toUpperCaseRecursive(obj: any, excludeKeys: string[] = [], seen = new WeakSet()) {
    if (obj && typeof obj === 'object') {
        if (seen.has(obj)) return; // evita ciclos infinitos
        seen.add(obj);

        for (const key of Object.keys(obj)) {
            const value = obj[key];
            if (typeof value === 'string' && !excludeKeys.includes(key)) {
                obj[key] = value.toUpperCase();
            } else if (typeof value === 'object') {
                toUpperCaseRecursive(value, excludeKeys, seen);
            }
        }
    }
}

