import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document } from "mongoose";
import { DatosPersonales } from "./datos-personales.schema";

@Schema({ _id: false })
class Horarios {
    @Prop()
    dia?: string;
    @Prop()
    inicio?: string;
    @Prop()
    fin?: string;
    @Prop()
    orden?: number;
}

const HorariosSchema = SchemaFactory.createForClass(Horarios);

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
    cargaHoraria?: number;
    @Prop({ type: [HorariosSchema] })
    horarios?: Horarios[];
    @Prop({ type: Number, default: 0 })
    totalGanadoBs?: number;
}
const DataSchema = SchemaFactory.createForClass(Data);

@Schema({ _id: false })
class ActividadDocenteAdministrativa {
    @Prop(type => [DataSchema])
    data?: Data[];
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
    tiempoCompletoCargaHoraria?: number;
    @Prop({ type: [HorariosSchema] })
    horarios?: Horarios[];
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
    cargaHoraria?: number;
    @Prop({ type: [HorariosSchema] })
    horarios?: Horarios[];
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
class DatosFormularioDeclaracion {
    @Prop()
    fechaDeclarada?: Date;
    @Prop()
    remuneracionSector?: number;
}

const DatosFormularioDeclaracionSchema = SchemaFactory.createForClass(DatosFormularioDeclaracion);

@Schema({ collection: 'declaracion_jurada' })
export class DeclaracionJurada extends Document {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'DatosPersonales', required: true })
    datosPersonales: DatosPersonales;
    @Prop({ type: ActividadDocenteAdministrativaSchema, _id: false })
    actividadDocenteAdministrativa: ActividadDocenteAdministrativa;
    @Prop({ type: [ActividadExtraUniversitariaSchema], _id: false })
    actividadExtraUniversitaria: ActividadExtraUniversitaria[];
    @Prop({ type: [ActividadAdministrativaSchema], _id: false })
    actividadAdministrativa: ActividadAdministrativa[];
    @Prop({ type: [ProfesionalJubiladoSchema], _id: false })
    profesionalJubilado: ProfesionalJubilado[];
    @Prop({ type: [OtraInformacionAdecuacionSchema], _id: false })
    otraInformacion: OtraInformacionAdecuacion[];
    @Prop({ type: CompatibilidadSumatoriaSchema, _id: false })
    compatibilidadSumatoria: CompatibilidadSumatoria;
    @Prop({ type: DatosFormularioDeclaracionSchema, _id: false })
    datosFormulario: DatosFormularioDeclaracion;
}

export const DeclaracionJuradaSchema = SchemaFactory.createForClass(DeclaracionJurada);

// para  las mayusculas
// Middleware pre-save
// Lista de exclusión
const EXCLUDE_FIELDS = ['correoElectronico', 'email'];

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

