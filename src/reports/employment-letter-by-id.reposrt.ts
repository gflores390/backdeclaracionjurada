import type { StyleDictionary, TDocumentDefinitions } from "pdfmake/interfaces";
import { headerSection } from "./sections/header.sections";

// Interfaz para Documento de Identidad
interface DocumentoIdentidad {
    tipo: string;
    numero: string;
    expedido: string;
}

// Interfaz para Dirección
interface Direccion {
    zona: string;
    urbanizacion: string;
    avenida: string;
    calle: string;
    numeroDomicilio: string;
}

// Interfaz para Datos Personales
interface ReportDatosPersonales {
    documentoIdentidad: DocumentoIdentidad;
    nombres: string;
    paterno: string;
    materno: string;
    apellidoCasada: string;
    fechaNacimiento: string; // o Date si lo necesitas parsear
    direccion: Direccion;
    telefonoDomicilio: string;
    celular: string;
    correoElectronico: string;
}

const style: StyleDictionary = {
    header: {
        fontSize: 22,
        bold: true,
        alignment: 'center',
        margin: [0, 20, 0, 20]
    },
    body: {
        fontSize: 12,
        alignment: 'justify',
        margin: [0, 0, 0, 70]
    },
    signature: {
        fontSize: 14,
        bold: true,
        alignment: 'left',
        // margin: [0, 20, 0, 0]
    },
    footer: {
        fontSize: 10,
        italics: true,
        alignment: 'center',
        margin: [0, 0, 0, 20],
    }
}


export const getEmploymentLetterByIDReport =
    (values: ReportDatosPersonales): TDocumentDefinitions => {
        const {
            documentoIdentidad,
            nombres,
            paterno,
            materno,
            apellidoCasada,
            fechaNacimiento,
            direccion,
            telefonoDomicilio,
            celular,
            correoElectronico
        } = values;
        const docDefinition: TDocumentDefinitions = {
            styles: style,
            header: headerSection({
                showLogo: true,
                showDate: true,
            }),
            content: [
                {
                    text: 'Constancia',
                    style: 'header'
                },
                {
                    text: `Yo, ${nombres} ${paterno} ${materno}${apellidoCasada ? ' de ' + apellidoCasada : ''}, portador(a) de ${documentoIdentidad.tipo} ${documentoIdentidad.numero} ${documentoIdentidad.expedido}, en mi calidad de [Cargo del Empleador] de [Nombre de la Empresa], por medio de la presente certifico que ha sido empleado(a) en nuestra empresa desde el [Fecha de Inicio del Empleado].\n\n
    Durante su empleo, ha desempeñado el cargo de [Cargo del Empleado], demostrando responsabilidad, compromiso y habilidades profesionales en sus labores.\n\n
    La jornada laboral es de [Número de Horas] horas semanales, con un horario de [Horario de Trabajo], cumpliendo con las políticas y procedimientos establecidos por la empresa.\n\n
    Dirección: Zona ${direccion.zona}, Urbanización ${direccion.urbanizacion}, Avenida ${direccion.avenida}, Calle ${direccion.calle}, Nro. ${direccion.numeroDomicilio}.\n
    Teléfono domicilio: ${telefonoDomicilio}, Celular: ${celular}, Email: ${correoElectronico}\n\n
    Esta constancia se expide a solicitud del interesado para los fines que considere conveniente.\n\n`,
                    style: 'body'
                },
                { text: `Atentamente`, style: 'signature' },
                { text: `${nombres} ${paterno} ${materno}${apellidoCasada ? ' de ' + apellidoCasada : ''}`, style: 'signature' },
                { text: `[Cargo del Empleador]`, style: 'signature' },
                { text: `[Nombre de la Empresa]`, style: 'signature' },
                { text: `${new Date().toLocaleDateString()}`, style: 'signature' },
            ],

            footer: {
                text: 'Este documento es una constancia de empleo y no representa un compromiso laboral.',
                style: 'footer',
            }
        };

        return docDefinition;
    };