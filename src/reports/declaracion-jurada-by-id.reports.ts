import type { StyleDictionary, TDocumentDefinitions, CanvasElement } from "pdfmake/interfaces";
import { headerSection } from "./sections/header.sections";
import { DeclaracionData } from "./declaracion-jurada.interface";
import { DateFormatter } from "src/helpers/date-formatter";

const style: StyleDictionary = {
    header: {
        fontSize: 9,
        bold: true,
        alignment: 'center',
        margin: [0, 70, 0, 0]
        // margin: [0, 20, 0, 0]
    },
    body: {
        fontSize: 8,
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
    },
    text: {
        fontSize: 8,
        alignment: 'justify',
    },
    titleDos: {
        fontSize: 7.8,
        bold: true,
        margin: [0, 10, 0, 5]
    },
    titleTres: {
        fontSize: 7.5,
        bold: true,
        margin: [0, 10, 0, 5]
    },
    numeroRomano: {
        fontSize: 8,
        bold: true,
        alignment: 'left',
        margin: [0, 0, 3, 0]
    },
    label: {
        fontSize: 8,
        bold: true,
        alignment: 'left',
    },
    data: {
        fontSize: 8,
        alignment: 'left',
        // decoration: 'underline',
        margin: [0, 0, 0, 5],
    }
}

const fondoHojaPapel = {
    image: 'assests/fondo_hoja_papel.png',
    width: 612,
    height: 792,
}

const linea: CanvasElement = {
    type: 'line',
    x1: 0,
    x2: 520,
    y1: 80,
    y2: 80,
    lineWidth: 1
};

const datosPersonalesBlock = (label: string, text: string) => {
    return {
        columns: [
            { text: `${label}`, style: 'label', width: 100 },
            {
                text: `${text}`,
                width: '*',
                style: 'data'
            }
        ],
        margin: [0, 0, 20, 0]
    }

};
export const getDeclaracionJuradaByIDReport =
    (values: Omit<DeclaracionData, '_id' | '__v'>): TDocumentDefinitions => {
        const {
            datosPersonales,
            actividadDocenteAdministrativa,
            actividadExtraUniversitaria,
            actividadAdministrativa,
            profesionalJubilado,
            otraInformacion,
            formulario
        } = values;
        const docDefinition: TDocumentDefinitions = {
            styles: style,
            background: fondoHojaPapel,
            // header: headerSection({
            //     showLogo: true,
            //     showDate: true,
            // }),
            content: [
                // {
                //     canvas: [linea],
                //     margin: [0, -15, 0, 0],
                // },
                {
                    text: `DECLARACIÓN JURADA DE DOBLE PERCEPCIÓN, COMPATIBILIDAD DE HORARIOS Y REMUNERACIÓN MÁXIMA PERMITIDA.
                        MES DECLARADO AGOSTO / 2025`,
                    style: 'header'
                },
                {
                    text: `I. MARCO LEGAL:`,
                    style: 'titleDos'
                },
                {
                    text: `De conformidad al Decreto Supremo N° 5301, mediante ley 1613 del 01 de enero de 2025, aprueba el Presupuesto General del Estado, para su
                    vigilancia durante la Gestión Fiscal del 1 d Enero al 31 de Diciembre de 2025 y que conforme se establece lo siguiente:`,
                    style: 'text'
                },
                // --- Articulo 38.---
                {
                    text: `Articulo 38. (Remuneración máxima en el sector público):`,
                    style: 'titleTres'
                },
                // Contenido del punto I. del Articulo 38
                {
                    columns: [
                        { text: 'I.', width: 25, style: 'numeroRomano' },
                        {
                            text: `Si los ingresos son similares o exceden a la remuneración máxima permitida, las áreas administrativas - financieras de las entidades contratantes verificarán la adecuación de las remuneraciones percibidas hasta el límite fijado por Ley.`,
                            width: '*',
                            style: 'text'
                        }
                    ],
                    margin: [0, 0, 0, 3]
                },
                // Contenido del punto II. del Articulo 38
                {
                    columns: [
                        { text: 'II.', width: 25, style: 'numeroRomano' },
                        {
                            text: `Los montos excedentarios a la remuneración máxima establecida para el sector público, constituyen deudas imprescriptibles por daño económico al Estado, cuya recuperación corresponde ser efectuada institucionalmente por la MAE de la entidad contratante.`,
                            width: '*',
                            style: 'text'
                        }
                    ],
                    margin: [0, 0, 0, 0]
                },

                // --- Articulo 39.---
                {
                    text: `Articulo 39. (Doble Percepción):`,
                    style: 'titleTres'
                },
                // Contenido del punto I. del Articulo 39
                {
                    columns: [
                        { text: 'I.', width: 25, style: 'numeroRomano' },
                        {
                            text: `Independientemente de la fuente de financiamiento, tipo de contrato y modalidad de pago, se prohíbe la doble percepción de remuneraciones por concepto de ingresos como servidor público o consultor de línea y simultáneamente percibir renta como titular del Sistema de Reparto, dietas, honorarios por servicios de consultoría de línea o producto, u otros pagos por prestación de servicios con cargo a recursos públicos.`,
                            width: '*',
                            style: 'text'
                        }
                    ],
                    margin: [0, 0, 0, 3]
                },
                // Contenido del punto II. del Articulo 39
                {
                    columns: [
                        { text: 'II.', width: 25, style: 'numeroRomano' },
                        {
                            text: `Las entidades públicas a fin de evitar la doble percepción con recursos públicos, deberán contar con una nota escrita de sus servidores y consultores de línea, que certifique la no percepción de otras remuneraciones con recursos públicos, la misma que tendrá carácter de Declaración Jurada, con excepción de los permitidos por la Ley. En caso que el Ministerio de Economía y Finanzas Públicas identifique doble percepción y notifique a las entidades, las mismas deberán tomar acciones para evitar la doble percepción.`,
                            width: '*',
                            style: 'text'
                        }
                    ],
                    margin: [0, 0, 0, 0]
                },
                // Datos Personales
                {
                    text: `II. DATOS PERSONALES:`,
                    style: 'titleDos'
                },
                {
                    layout: 'noBorders',
                    table: {
                        headerRows: 1,
                        widths: ['auto', 'auto',],
                        body: [
                            [
                                datosPersonalesBlock('NOMBRES Y APELLIDOS:', `${datosPersonales.nombres} ${datosPersonales.paterno} ${datosPersonales.materno}${datosPersonales.apellidoCasada ? ' de ' + datosPersonales.apellidoCasada : ''}`),
                                datosPersonalesBlock('FECHA DE NACIMIENTO:', `${DateFormatter.getDDMMMMYYYY(datosPersonales.fechaNacimiento)}`),
                            ],
                            [
                                datosPersonalesBlock('TIPO DE DOCUMENTO:', `${datosPersonales.documentoIdentidad.tipo}`),
                                datosPersonalesBlock('NÚMERO:', `${datosPersonales.documentoIdentidad.numero}`),
                            ],
                            [
                                datosPersonalesBlock('ZONA:', `${datosPersonales.direccion.zona}`),
                                datosPersonalesBlock('URBANIZACIÓN:', `${datosPersonales.direccion.urbanizacion}`),
                            ],
                            [
                                datosPersonalesBlock('AVENIDA:', `${datosPersonales.direccion.avenida}`),
                                datosPersonalesBlock('CALLE:', `${datosPersonales.direccion.calle}`),
                            ],
                            [
                                datosPersonalesBlock('NUMERO TELEFONICO DOMICILIO:', `${datosPersonales.telefonoDomicilio}`),
                                datosPersonalesBlock('NÚMERO CELULAR:', `${datosPersonales.celular}`),
                            ],
                            [
                                datosPersonalesBlock('CORREO ELECTRONICO INSTITUCIONAL/PERSONAL:', `${datosPersonales.correoElectronico}`),
                                datosPersonalesBlock('', ``),
                            ],
                        ]
                    }
                },




                { text: `Atentamente`, style: 'signature' },
                { text: `${datosPersonales.nombres} ${datosPersonales.paterno} ${datosPersonales.materno}${datosPersonales.apellidoCasada ? ' de ' + datosPersonales.apellidoCasada : ''}`, style: 'signature' },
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