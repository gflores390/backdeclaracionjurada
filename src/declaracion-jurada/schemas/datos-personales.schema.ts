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
    @Prop(type => DireccionSchema)
    direccion: Direccion;
    @Prop()
    telefonoDomicilio?: string;
    @Prop({ required: true })
    celular: string;
    @Prop({ unique: true, required: true })
    correoElectronico: string;
};


export const DatosPersonalesSchema = SchemaFactory.createForClass(DatosPersonales);