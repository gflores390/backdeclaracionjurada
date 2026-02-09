import type { StyleDictionary, TDocumentDefinitions, CanvasElement } from "pdfmake/interfaces";
import { headerSection } from "./sections/header.sections";
import { FormularioInterface } from "./declaracion-jurada.interface";
import { DateFormatter } from "src/helpers/date-formatter";
import { footerSection } from "./sections/footer.sections";

const style: StyleDictionary = {
    header: {
        fontSize: 9,
        bold: true,
        alignment: 'center',
        // margin: [0, 70, 0, 0]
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
    },
    labelT: {
        fontSize: 6,
        bold: true,
        alignment: 'center',
    },
    dataT: {
        fontSize: 5,
        alignment: 'center',
        // decoration: 'underline',
        margin: [0, 0, 0, 5],
    }
}

const fondoHojaPapel = {
    image: 'assests/fondo_hoja_papel.png',
    width: 612,
    height: 792,
}

const datosPersonalesBlock = (label: string, text: string, width?: number) => {
    width = width || 130;
    return {
        columns: [
            { text: `${label}`, style: 'label', width: width },
            {
                text: `${text}`,
                width: '*',
                style: 'data'
            }
        ],
        margin: [5, 0, 17, 3]
    }
};

const dottedBorderLayout = {
    hLineWidth: (i, node) => (i === 0 || i === node.table.body.length) ? 1 : 0,
    vLineWidth: (i, node) => (i === 0 || i === node.table.widths.length) ? 1 : 0,
    hLineColor: () => '#006EB3',
    vLineColor: () => '#006EB3',
    hLineStyle: () => ({ dash: { length: 3, space: 2 } }),
    vLineStyle: () => ({ dash: { length: 3, space: 2 } }),
    paddingLeft: (i, node) => (i === 0 || i === node.table.body.length) ? 8 : 0,
    paddingRight: () => 0,
    paddingTop: (i, node) => (i === 0 || i === node.table.body.length) ? 10 : 0,
    paddingBottom: () => 0
};

const dottedBorderTableLayout = {
    // hLineWidth: (i, node) => (i === 0 || i === 1) ? 0 : 1,
    hLineWidth: () => 1,
    vLineWidth: () => 1,
    hLineColor: () => '#006EB3',
    vLineColor: () => '#006EB3',
    hLineStyle: () => ({ dash: { length: 3, space: 2 } }),
    vLineStyle: () => ({ dash: { length: 3, space: 2 } }),
    paddingLeft: () => 5,
    paddingRight: () => 5,
    paddingTop: () => 5,
    paddingBottom: () => 5,
    fillColor: function (i, node) {
        if (i === 0) {
            return '#C8D5EA';
        }
        if (i === node.table.body.length - 1) {
            return '#C8D5EA';
        }
        return (i % 2 === 0) ? '#f3f3f3' : null;
    }
};


const signatureLayout = {
    hLineWidth: (i, node) => (i > 0) ? 1 : 0,
    vLineWidth: () => 0,
    hLineColor: () => '#006EB3',
    paddingTop: () => 5,
    paddingBottom: () => 5,
    hLineStyle: () => ({ dash: { length: 2, space: 2 } }),

};

const noBorderSignatureLayout = {
    line: {
        x1: 0,
        y1: 0,
        x2: 300, // ancho de la línea
        y2: 0,
        lineWidth: 1,
        dash: { length: 2, space: 2 }, // línea segmentada
        lineColor: '#006EB3'
    },
    textFirma: {
        bold: true,
        style: 'titleDos',
        fontSize: 9,
        alignment: 'center',
        margin: [0, 0, 0, 2]
    },
    textNombre: {
        bold: true,
        style: 'titleDos',
        fontSize: 9,
        alignment: 'center',
        margin: [0, 0, 0, 1]
    },
    textCI: {
        bold: true,
        style: 'titleDos',
        fontSize: 9,
        alignment: 'center',
        margin: [0, 0, 0, 0]
    }
};

export const getDeclaracionJuradaByPdfBefore =
    (values: FormularioInterface): TDocumentDefinitions => {
        const docDefinition: TDocumentDefinitions = {
            pageSize: 'LEGAL',
            styles: style,
            background: fondoHojaPapel,
            header: headerSection({
                showLogo: false,
                showDate: false,
            }),
            footer: (currentPage, pageCount, pageSize) => {
                return footerSection(currentPage, pageCount, pageSize, values.persona.nombresApellidos);
            },
            info: {
                title: 'Declaración Jurada',
                author: 'Área de Sistemas',
                subject: 'Declración jurada de la Universidad Pública del Alto',
                keywords: 'declaracion, jurada, teamPSG, upea, sistema',
                creator: 'Área de Sistemas',
                producer: 'pdfmake',
            },
            pageMargins: [50, 120, 40, 60],
            content: [
                {
                    text: `DECLARACIÓN JURADA DE DOBLE PERCEPCIÓN, COMPATIBILIDAD DE HORARIOS Y REMUNERACIÓN MÁXIMA PERMITIDA.
                        MES DECLARADO ${DateFormatter.getDateCabecera(new Date())}`,
                    style: 'header'
                },
                {
                    text: `I. MARCO LEGAL:`,
                    style: 'titleDos'
                },
                {
                    text: `De conformidad al Decreto Supremo N° 5301, mediante ley 1613 del 01 de enero de 2025, aprueba el Presupuesto General del Estado, para su
                    vigilancia durante la Gestión Fiscal del 1 de Enero al 31 de Diciembre de 2025 y que conforme se establece lo siguiente:`,
                    style: 'text'
                },
                {
                    text: `Articulo 38. (Remuneración máxima en el sector público):`,
                    style: 'titleTres'
                },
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
                {
                    text: `Articulo 39. (Doble Percepción):`,
                    style: 'titleTres'
                },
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
                    layout: dottedBorderLayout, // tu layout de bordes
                    table: {
                        headerRows: 1,
                        widths: ['*', '*'], // ambas columnas iguales
                        body: [
                            [
                                {
                                    stack: [{
                                        columns: [
                                            { text: 'NOMBRES Y APELLIDOS:', style: 'label', width: 120 },
                                            { text: values.persona.nombresApellidos, style: 'data' },
                                        ],
                                        margin: [0, 2, 0, 2]
                                    }]
                                },
                                {
                                    stack: [{
                                        columns: [
                                            { text: 'FECHA DE NACIMIENTO:', style: 'label', width: 120 },
                                            { text: DateFormatter.getDate(values.persona.fechaNacimiento), style: 'data' },
                                        ],
                                        margin: [0, 2, 0, 2]
                                    }]
                                }
                            ],
                            [
                                {
                                    stack: [{
                                        columns: [
                                            { text: 'TIPO DE DOCUMENTO:', style: 'label', width: 120 },
                                            { text: values.persona.tipoDocumento, style: 'data' },
                                        ],
                                        margin: [0, 2, 0, 2]
                                    }]
                                },
                                {
                                    stack: [{
                                        columns: [
                                            { text: 'NÚMERO:', style: 'label', width: 60 },
                                            { text: values.persona.ci, style: 'data' },
                                        ],
                                        margin: [0, 2, 0, 2]
                                    }]
                                }
                            ],
                            [
                                {
                                    stack: [{
                                        columns: [
                                            { text: 'NÚMERO TELEFÓNICO:', style: 'label', width: 110 },
                                            { text: values.persona.telefono ?? '', style: 'data' },
                                        ],
                                        margin: [0, 2, 0, 2]
                                    }]
                                },
                                {
                                    stack: [{
                                        columns: [
                                            { text: 'NÚMERO CELULAR:', style: 'label', width: 100 },
                                            { text: values.persona.celular ?? '', style: 'data' },
                                        ],
                                        margin: [0, 2, 0, 2]
                                    }]
                                }
                            ],
                            [
                                {
                                    colSpan: 2,
                                    stack: [{
                                        columns: [
                                            { text: 'CORREO ELECTRÓNICO:', style: 'label', width: 140 },
                                            { text: values.persona.correo ?? '', style: 'data' },
                                        ],
                                        margin: [0, 2, 0, 2]
                                    }]
                                },
                                ''
                            ],
                            [
                                {
                                    colSpan: 2,
                                    stack: [{
                                        columns: [
                                            { text: 'DOMICILIO:', style: 'label', width: 70 },
                                            { text: values.persona.domicilio ?? '', style: 'data' },
                                        ],
                                        margin: [0, 2, 0, 2]
                                    }]
                                },
                                ''
                            ],
                        ]
                    }
                },
                // ACTIVIDAD DOCENTE
                {
                    text: `III.ACTIVIDAD DOCENTE Y / O ADMINISTRATIVA EN LA UPEA: `,
                    style: 'titleDos'
                },
                {
                    layout: dottedBorderTableLayout,
                    table: {
                        headerRows: 1,
                        widths: ['*', '*', 30, 35, 40, 28, 45, 55, 35],
                        body: [
                            [
                                { text: `DEPENDENCIA, DECANATURA, AREA O ADMINISTRATIVA`, bold: true, style: 'labelT' },
                                { text: `CARRERA O INSTITUTO`, bold: true, style: 'labelT' },
                                { text: `MATERIA / SIGLA O CARGO ADMINISTRATIVO`, bold: true, style: 'labelT' },
                                { text: `CATEGORIA`, bold: true, style: 'labelT' },
                                { text: `CARGO`, bold: true, style: 'labelT' },
                                { text: `CARGA\nHORARIA`, bold: true, style: 'labelT' },
                                { text: `INTERVALO DE FECHA`, bold: true, style: 'labelT' },
                                { text: `HORARIOS`, bold: true, style: 'labelT' },
                                { text: `TOTAL\nGANADO\n(Bs)`, bold: true, style: 'labelT' },
                            ],
                            ...values.actividadesDocentes?.map((actividad) => [
                                { text: actividad.dependenciaDecanaturaArea, style: 'dataT' },
                                { text: actividad.carreraInstituto, style: 'dataT' },
                                { text: actividad.materiaSigla, style: 'dataT' },
                                { text: actividad.categoriaDocente, style: 'dataT' },
                                { text: actividad.cargo, style: 'dataT' },
                                { text: actividad.cargaHoraria, style: 'dataT' },
                                { text: `${DateFormatter.getDate(actividad.fechaInicio)} - ${DateFormatter.getDate(actividad.fechaFin)}`, fontSize: 6.5, alignment: 'center' },
                                { text: actividad.horarios?.map(h => `${h.horaInicio ?? ""}: ${h.horaFin ?? ""} - ${h.dia ?? ""}`).join("\n") || "", fontSize: 6.5 },
                                { text: actividad.totalGanado ?? 0, style: 'dataT' },
                            ]) ?? [],
                            (values.actividadesDocentes?.length ?? 0) > 0
                                ?
                                [
                                    {
                                        text: (values.actividadesDocentes ?? []).length > 0
                                            ? `Carga Horaria: ${(values.actividadesDocentes ?? []).reduce((acc, a) => acc + (a.cargaHoraria ?? 0), 0)} | Total Ganado: ${new Intl.NumberFormat('es-BO', { style: 'currency', currency: 'BOB' }).format(
                                                (values.actividadesDocentes ?? []).reduce((acc, a) => acc + (a.totalGanado ?? 0), 0)
                                            )}`
                                            : 'No aplica',
                                        bold: true,
                                        alignment: 'center',
                                        fontSize: 7,
                                        colSpan: 9
                                    },
                                    '', '', '', '', '', '', '', '' // las otras 8 celdas vacías necesarias para colSpan
                                ]

                                : [
                                    {
                                        text: 'No aplica',
                                        bold: true,
                                        alignment: 'center',
                                        fontSize: 9,
                                        colSpan: 9,
                                    },
                                    '', '', '', '', '', '', '', ''
                                ]



                        ],
                    },
                    margin: [0, 0, 0, 5]
                },
                {
                    text: `(*) Adjuntar boleta de pago`,
                    style: 'text'
                },
                {
                    text: `(*) Debe incluir cursos extracurriculares.`,
                    style: 'text'
                },
                // ACTIVIDAD EXTRA UNIVERSITARIA
                {
                    text: `IV.ACTIVIDAD EXTRA UNIVERSITARIA: `,
                    style: 'titleDos',
                },
                {
                    layout: dottedBorderTableLayout,
                    table: {
                        dontBreakRows: true,
                        headerRows: 1,
                        widths: ['*', 80, 50, 50, 80, 60, '*'],
                        body: [
                            [
                                { text: `NOMBRE DE LA INSTITUCIÓN PÚBLICA O PRIVADA`, bold: true, style: 'labelT' },
                                { text: `NIVEL O CARGO OCUPACIONAL`, bold: true, style: 'labelT' },
                                { text: `ACTIVIDAD PÚBLICA O PRIVADA`, bold: true, style: 'labelT' },
                                { text: `CARGA\nHORARIA`, bold: true, style: 'labelT' },
                                { text: `INTERVALO DE FECHA`, bold: true, style: 'labelT' },
                                { text: `HORARIOS`, bold: true, style: 'labelT' },
                                { text: `TOTAL\nGANADO\n(Bs)`, bold: true, style: 'labelT' },
                            ],
                            ...values.actividadesExtra.map((actividad) => [
                                { text: actividad.nombreInstitucion, style: 'dataT' },
                                { text: actividad.nivelCargoOcupacional, style: 'dataT' },
                                { text: actividad.actividadPublicaPrivada, style: 'dataT' },
                                { text: actividad.cargaHoraria, style: 'dataT' },
                                { text: `${DateFormatter.getDate(actividad.fechaInicio)} - ${DateFormatter.getDate(actividad.fechaFin)}`, fontSize: 6.5, alignment: 'center' },
                                { text: actividad.horarios?.map(h => `${h.horaInicio ?? ""}: ${h.horaFin ?? ""} - ${h.dia ?? ""}`).join("\n") || "", fontSize: 6.5 },
                                { text: actividad.totalGanado ?? 0, style: 'dataT' },
                            ]),
                            (values.actividadesExtra?.length ?? 0) > 0
                                ? [
                                    {
                                        text: `Carga Horaria: ${(values.actividadesExtra ?? []).reduce((acc, a) => acc + (a.cargaHoraria ?? 0), 0)} | Total Ganado: ${new Intl.NumberFormat('es-BO', { style: 'currency', currency: 'BOB' }).format(
                                            (values.actividadesExtra ?? []).reduce((acc, a) => acc + (a.totalGanado ?? 0), 0)
                                        )}`,
                                        bold: true,
                                        alignment: 'center',
                                        fontSize: 9,
                                        colSpan: 7 // ocupa toda la fila
                                    },
                                    '', '', '', '', '', '' // las 6 celdas vacías necesarias para colSpan
                                ]
                                : [
                                    {
                                        text: 'No aplica',
                                        bold: true,
                                        alignment: 'center',
                                        fontSize: 9,
                                        colSpan: 7, // ocupa toda la fila
                                    },
                                    '', '', '', '', '', '' // celdas vacías necesarias para colSpan
                                ]
                        ],
                    },
                    margin: [0, 0, 0, 5]
                },
                {
                    text: `(*) Adjuntar fotocopia de Boleta de Pago o Certificación del total ganado en el caso del sector publico.`,
                    style: 'text'
                },
                {
                    text: `(*) Adjuntar Contrato suscrito o Memorándum de designación.Incluye para Personal de Planta.Eventual o Consultorías, incluyen consultorías en línea y por producto suscritas con otra entidades públicas.`,
                    style: 'text'
                },
                // ACTIVIDAD ADMINISTRATIVA EN OTRAS INSTITUCION
                {
                    text: `V.ACTIVIDAD ADMINISTRATIVA EN OTRAS INSTITUCIONES PÚBLICAS O DEL SECTOR PRIVADO: `,
                    style: 'titleDos'
                },
                {
                    layout: dottedBorderTableLayout,
                    table: {
                        dontBreakRows: true,
                        headerRows: 1,
                        widths: ['*', 80, 70, 70, 50, 60, '*'],
                        body: [
                            [
                                { text: `NOMBRE DE LA INSTITUCIÓN PÚBLICA O PRIVADA`, bold: true, style: 'labelT' },
                                { text: `NIVEL O CARGO OCUPACIONAL`, bold: true, style: 'labelT' },
                                { text: `ACTIVIDAD PÚBLICA O PRIVADA`, bold: true, style: 'labelT' },
                                { text: `CARGA\nHORARIA`, bold: true, style: 'labelT' },
                                { text: `INTERVALO DE FECHA`, bold: true, style: 'labelT' },
                                { text: `HORARIOS`, bold: true, style: 'labelT' },
                                { text: `TOTAL\nGANADO\n(Bs)`, bold: true, style: 'labelT' },
                            ],
                            ...values.actividadesAdministrativa.map((actividad) => [
                                { text: actividad.nombreInstitucion, style: 'dataT' },
                                { text: actividad.nivelCargoOcupacional, style: 'dataT' },
                                { text: actividad.actividadPublicaPrivada, style: 'dataT' },
                                { text: actividad.cargaHoraria, style: 'dataT' },
                                { text: `${DateFormatter.getDate(actividad.fechaInicio)} - ${DateFormatter.getDate(actividad.fechaFin)}`, fontSize: 6.5, alignment: 'center' },
                                { text: actividad.horarios?.map(h => `${h.horaInicio ?? ""}: ${h.horaFin ?? ""} - ${h.dia ?? ""}`).join("\n") || "", fontSize: 6.5 },
                                { text: actividad.totalGanado ?? 0, style: 'dataT' },
                            ]),
                            (values.actividadesAdministrativa?.length ?? 0) > 0
                                ? [
                                    {
                                        text: `Carga Horaria: ${(values.actividadesAdministrativa ?? []).reduce((acc, a) => acc + (a.cargaHoraria ?? 0), 0)} | Total Ganado: ${new Intl.NumberFormat('es-BO', { style: 'currency', currency: 'BOB' }).format(
                                            (values.actividadesAdministrativa ?? []).reduce((acc, a) => acc + (a.totalGanado ?? 0), 0)
                                        )}`,
                                        bold: true,
                                        alignment: 'center',
                                        fontSize: 9,
                                        colSpan: 7 // ocupa toda la fila
                                    },
                                    '', '', '', '', '', '' // celdas vacías necesarias para colSpan
                                ]
                                : [
                                    {
                                        text: 'No aplica',
                                        bold: true,
                                        alignment: 'center',
                                        fontSize: 9,
                                        colSpan: 7, // ocupa toda la fila
                                    },
                                    '', '', '', '', '', '' // celdas vacías necesarias para colSpan
                                ]
                        ],
                    },
                    margin: [0, 0, 0, 5]
                },
                {
                    text: `(*) Adjuntar fotocopia de Boleta de Pago o Certificación del total ganado en el caso del sector público.`,
                    style: 'text'
                },
                {
                    text: `(*) Adjuntar contrato suscrito o Memorándum de designación.Incluye para Personal de Planta, Eventual o Consultorías, incluyen consultorías en línea y por producto suscritas con otras entidades públicas.`,
                    style: 'text'
                },
                //  PROFESIONAL JUBILADO
                {
                    text: `VI.PROFESIONAL JUBILADO: `,
                    style: 'titleDos'
                },
                {
                    layout: dottedBorderTableLayout,
                    table: {
                        dontBreakRows: true,
                        keepWithHeaderRows: 1,
                        headerRows: 1,
                        widths: ['*', 90, 80, 150],
                        body: [
                            [
                                { text: `NOMBRE DE LA INSTITUCIÓN PÚBLICA O PRIVADA`, bold: true, style: 'labelT' },
                                { text: `NIVEL / CARGO`, bold: true, style: 'labelT' },
                                { text: `FECHA DE JUBILACIÓN`, bold: true, style: 'labelT' },
                                { text: `MONTO SOLO TITULAR SENASIR COMPENSACIÓN DE COTIZACIÓN CCM MENSUAL(Bs.)`, bold: true, style: 'labelT' },
                            ],
                            ...values.profesionalesJubilados.map((actividad) => [
                                { text: actividad.nombreInstitucion, style: 'dataT' },
                                { text: actividad.nivelCargoOcupacional, style: 'dataT' },
                                { text: DateFormatter.getDate(actividad.fechaJubilacion), style: 'dataT' },
                                { text: actividad.montoTitular, style: 'dataT' }
                            ]),
                            (values.profesionalesJubilados?.length ?? 0) > 0
                                ? [
                                    {
                                        text: new Intl.NumberFormat('es-BO', { style: 'currency', currency: 'BOB' }).format(
                                            (values.profesionalesJubilados ?? []).reduce((acc, a) => acc + (a.montoTitular || 0), 0)
                                        ),
                                        bold: true,
                                        alignment: 'center',
                                        fontSize: 9,
                                        colSpan: 4 // ocupa toda la fila
                                    },
                                    '', '', '' // las 3 celdas vacías necesarias para colSpan
                                ]
                                : [
                                    {
                                        text: 'No aplica',
                                        bold: true,
                                        alignment: 'center',
                                        fontSize: 9,
                                        colSpan: 4, // ocupa toda la fila
                                    },
                                    '', '', '' // celdas vacías necesarias para colSpan
                                ]
                        ],
                    },
                    margin: [0, 0, 0, 5]
                },
                {
                    text: `(*) Solo para Docentes Jubilados`,
                    style: 'text'
                },
                {
                    text: `(*)  Adjuntsr fotocopia de boleta de Renta`,
                    style: 'text'
                },
                // SUMATORIA
                {
                    text: `VII.COMPATIBILIDAD Y SUMATORIA: `,
                    style: 'titleDos'
                },
                {
                    layout: dottedBorderTableLayout,
                    table: {
                        dontBreakRows: true,
                        headerRows: 1,
                        widths: ['auto', 'auto', 'auto', '*'],
                        body: [
                            [
                                {
                                    text: 'SUMATORIA DE TOTAL GANADO SECTOR PÚBLICO (Bs.)',
                                    bold: true,
                                    colSpan: 4,
                                    alignment: 'center',
                                    fontSize: 10
                                },
                                '', '', ''
                            ],
                            [
                                {
                                    text: new Intl.NumberFormat('es-BO', {
                                        style: 'currency',
                                        currency: 'BOB'
                                    }).format(values.sumatoriaTotal ?? 0),
                                    bold: true,
                                    colSpan: 4,
                                    alignment: 'center',
                                    fontSize: 9
                                },
                                '', '', ''
                            ]
                        ]
                        ,
                    },
                    margin: [0, 0, 0, 10],
                },
                {
                    text: `Si acaso incurriere en incompatibilidad funcionaria comprobada, autorizo expresamente el descuento de lo percibido en demasía, incluido los aportes patronales.De igual manera con referencia a los ingresos percibidos con recursos públicos, rentas del Sistema de Reparto o pago de compensación de Cotizaciones mensual, declaro lo siguiente: `,
                    style: 'text',
                    margin: [0, 0, 0, 5]
                },
                {
                    text: `¿Son iguales o superiores al del Presidente del Estado Plurinacional de Bolivia ? SI [   ]    NO [   ]`,
                    style: 'text',
                    alignment: 'center',
                    margin: [0, 0, 0, 5]
                },
                {
                    text: `Por la descripción que antecede expreso juramento formal sobre la información otorgada, por lo que no me hallo comprendido en incompatibilidad de trabajo con otra instttución PUBLICA O PRIVADA.en colisión de horarios u otro obstáculo que impida el eficiente desarrollo de mis actividades, tanto como: Docencia, investigación o Coordinación en la Direcciónde Posgrado de la UPEA`,
                    style: 'text',
                    margin: [0, 0, 0, 7]
                },
                {
                    text: `Declaro quela información proporcionada es fidedigna, pudiendo el Area de Recursos Humanos verificar la misma en cualquier momento en caso de modificación de información con respecto a la remuneración máxima permitida y si el caso amerita, me comprometo a realizar la actualización de los datos por escrito ante a Direcc1ón de Posgrado y la Dirección de Recursos Humanos en 48 horas de producido el cambio.`,
                    style: 'text',
                    margin: [0, 0, 0, 75]
                },
                // FIRMA
                {
                    text: `EL ALTO, ${DateFormatter.getDDMMMMYYYY(new Date())}`,
                    style: 'text',
                    alignment: 'right',
                    margin: [0, 0, 0, 50]
                },
                {
                    stack: [
                        {
                            // Línea segmentada para firmar
                            canvas: [
                                {
                                    type: 'line', // obligatorio
                                    x1: 0,
                                    y1: 0,
                                    x2: 230, // ancho de la línea
                                    y2: 0,
                                    lineWidth: 1,
                                    dash: { length: 2, space: 2 }, // línea segmentada
                                    lineColor: '#006EB3'
                                }
                            ],
                            margin: [0, 0, 0, 2],
                            alignment: 'center'
                        },
                        {
                            text: 'Firma', // Texto centrado sobre la línea
                            bold: true,
                            style: 'titleDos',
                            fontSize: 9,
                            alignment: 'center',
                            margin: [0, 0, 0, 2]
                        },
                        {
                            text: `Nombre(s) y Apellidos: ${values.persona.nombresApellidos}`,
                            bold: true,
                            style: 'titleDos',
                            fontSize: 9,
                            alignment: 'center',
                            margin: [0, 0, 0, 1]
                        },
                        {
                            text: `C.I.: ${values.persona.ci}`,
                            bold: true,
                            style: 'titleDos',
                            fontSize: 9,
                            alignment: 'center',
                            margin: [0, 0, 0, 0]
                        }
                    ]
                }
            ],
        };

        return docDefinition;
    };


