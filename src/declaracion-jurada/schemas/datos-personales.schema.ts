import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema({ _id: false })
class DocumentoIdentidad {
    @Prop({ required: true, name: 'id_api' })
    id_api: number;
    @Prop({ required: true })
    tipo: string;
    @Prop({ required: true })
    numero: string;
    @Prop()
    expedido?: string;
};

const DocumentoIdentidadSchema = SchemaFactory.createForClass(DocumentoIdentidad);
// Indice para mayor velocidad
DocumentoIdentidadSchema.index({ numero: 1 }, { unique: true });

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

@Schema({ collection: 'datos_personales' })
export class DatosPersonales extends Document {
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
    // @Prop(type => DireccionSchema)
    // direccion: Direccion;
    @Prop()
    direccion?: string;
    @Prop()
    telefonoDomicilio?: string;
    @Prop({ required: true })
    celular: string;
    @Prop({ unique: true, required: true })
    correoElectronico: string;
};


export const DatosPersonalesSchema = SchemaFactory.createForClass(DatosPersonales);


// para  las mayusculas
// Middleware pre-save
// Lista de exclusión
const EXCLUDE_FIELDS = ['correoElectronico', 'email'];

// pre-save
DatosPersonalesSchema.pre('save', function (next) {
    toUpperCaseRecursive(this, EXCLUDE_FIELDS);
    next();
});

// pre-findOneAndUpdate (cubre también findByIdAndUpdate)
DatosPersonalesSchema.pre('findOneAndUpdate', function (next) {
    transformUpdate(this.getUpdate());
    next();
});

// pre-updateOne
DatosPersonalesSchema.pre('updateOne', function (next) {
    transformUpdate(this.getUpdate());
    next();
});

// pre-updateMany
DatosPersonalesSchema.pre('updateMany', function (next) {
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

