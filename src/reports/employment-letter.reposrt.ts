import type { Content, StyleDictionary, TDocumentDefinitions } from "pdfmake/interfaces";

const style: StyleDictionary = {
    header: {
        fontSize: 22,
        bold: true,
        alignment: 'center',
        margin: [0, 0, 0, 20]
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
    }
}

const logo: Content = {
    image: 'assests/tucan-code-logo.png',
    width: 100,
    height: 100,
    alignment: 'center',
    margin: [0, 0, 0, 20],
};
// video 08
export const getEmploymentLetterReport = (): TDocumentDefinitions => {
    const docDefinition: TDocumentDefinitions = {
        styles: style,
        header: {
            columns: [logo]
        },
        content: [
            {
                text: 'constancia',
                style: 'header'
            },
            {
                text: `
             Yo, [Nombre del Empleador], en mi calidad de [Cargo del Empleador] de [Nombre de la Empresa], por medio de la presente certifico que [Nombre del Empleado] ha sido empleado en nuestra empresa desde el [Fecha de Inicio del Empleado]. \n\n
             Durante su empleo, el Sr./Sra. [Nombre del Empleado] ha desempeñado el cargo de [Cargo del Empleado], demostrando responsabilidad, compromiso y habilidades profesionales en sus labores. \n\n
             La jornada laboral del Sr./Sra. [Nombre del Empleado] es de [Número de Horas] horas semanales, con un horario de [Horario de Trabajo], cumpliendo con las políticas y procedimientos establecidos por la empresa. \n\n
             Esta constancia se expide a solicitud del interesado para los fines que considere conveniente. \n\n
            `,
                style: 'body'
            },
            { text: `Atentamente`, style: 'signature' },
            { text: `[Nombre del Empleador]`, style: 'signature' },
            { text: `[Cargo del Empleador]`, style: 'signature' },
            { text: `[Nombre de la Empresa]`, style: 'signature' },
            { text: `[Fecha de Emisión]`, style: 'signature' },
        ],
    };

    return docDefinition;
};