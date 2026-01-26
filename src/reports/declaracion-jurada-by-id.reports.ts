import type { StyleDictionary, TDocumentDefinitions, Content } from "pdfmake/interfaces";
import { headerSection } from "./sections/header.sections";
import { DeclaracionData } from "./declaracion-jurada.interface";
import { DateFormatter } from "src/helpers/date-formatter";
import { footerSection } from "./sections/footer.sections";

// ==================== CONSTANTES ====================
const COLORS = {
    primary: '#B8C9E8',
    border: '#6B7280',
} as const;

const TABLE_CONFIG = {
    borderRadius: 8,
    headerHeight: 30,
    lineWidth: 1,
    padding: {
        left: 10,
        right: 3.7,
        top: 4,
        bottom: 4,
    },
} as const;

const MARGINS = {
    contentVerticalOffset: -15,
    columnInternalLeft: 10,
    columnInternalRight: -77,
} as const;

// ==================== ESTILOS ====================
const style: StyleDictionary = {
    header: {
        fontSize: 9,
        bold: true,
        alignment: 'center',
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
        margin: [0, 0, 0, 5],
        italics: true
    },
    labelT: {
        fontSize: 6,
        bold: true,
        alignment: 'center',
    },
    dataT: {
        fontSize: 5,
        alignment: 'left',
        margin: [0, 0, 0, 8],
        lineHeight: 5.3
    },
};

// ==================== CONFIGURACIONES REUTILIZABLES ====================
const fondoHojaPapel = {
    image: 'assests/fondo_hoja_papel.png',
    width: 612,
    height: 792,
    absolutePosition: { x: 0, y: -30 }
};


// ==================== FACTORY DE LAYOUTS ====================
interface TableLayoutOptions {
    skipFirstHLine?: boolean;
    skipSecondHLine?: boolean;
    paddingRight?: number;
    vLineStyle?: { length: number; space: number };
    showAllBorders?: boolean;
    showTopBorder?: boolean;
    showBottomBorder?: boolean;
    showLeftBorder?: boolean;
    showRightBorder?: boolean;
    hideLastRowBorders?: boolean;
    shortenSideLines?: boolean;

}

const createTableLayout = (options: TableLayoutOptions = {}) => {
    const {
        skipFirstHLine = false,
        skipSecondHLine = false,
        paddingRight = TABLE_CONFIG.padding.right,
        vLineStyle = { length: 3, space: 2 },
        showAllBorders = false,
        showTopBorder = false,
        showBottomBorder = false,
        showLeftBorder = false,
        showRightBorder = false,
        hideLastRowBorders = false,
        shortenSideLines = false,
    } = options;

    return {
        hLineWidth: (i: number, node: any) => {
            // Si hideLastRowBorders está activo y es la última fila, no mostrar bordes
            if (hideLastRowBorders && i === node.table.body.length) {
                return 0;
            }

            if (showAllBorders) return 1;

            if (i === 0) {
                if (showTopBorder) return 1;
                if (skipFirstHLine) return 0;
            }

            if (i === 1 && skipSecondHLine) return 0;

            if (i === node.table.body.length) {
                return showBottomBorder ? 1 : 0;
            }

            return 1;
        },
        vLineWidth: (i: number, node: any) => {
            if (showAllBorders) return 1;

            if (i === 0) {
                return showLeftBorder ? 1 : 0;
            }

            if (i === node.table.widths.length) {
                return showRightBorder ? 1 : 0;
            }

            return 1;
        },
        hLineColor: (i: number, node: any) => {
            // Si hideLastRowBorders está activo, hacer transparentes los bordes de la última fila
            if (hideLastRowBorders && (i === node.table.body.length - 1 || i === node.table.body.length)) {
                return 'transparent';
            }
            return COLORS.primary;
        },
        vLineColor: (i: number, node: any) => {
            // Si hideLastRowBorders está activo, hacer transparentes los bordes verticales de la última fila
            if (hideLastRowBorders) {
                return 'transparent';
            }
            return COLORS.primary;
        },

        hLineStyle: () => ({ dash: { length: 3, space: 2 } }),
        vLineStyle: () => ({ dash: vLineStyle }),
        paddingLeft: () => TABLE_CONFIG.padding.left,
        paddingRight: () => paddingRight,
        paddingTop: () => TABLE_CONFIG.padding.top,
        paddingBottom: (i: number, node: any) => {
            // ⬅️ Agregar espacio en la última fila para acortar visualmente las líneas laterales
            if (shortenSideLines && i === node.table.body.length - 1) {
                return TABLE_CONFIG.padding.bottom - 17;
            }
            return TABLE_CONFIG.padding.bottom;
        },
        fillColor: (i: number) => i === 0 ? COLORS.primary : null
    };
};

// ==================== LAYOUTS PRE-CONFIGURADOS ====================
const roundedTableLayout = createTableLayout();

const roundedTableLayoutWithBorders = createTableLayout({
    showAllBorders: true,
    hideLastRowBorders: true,
    shortenSideLines: true
});

const roundedTableLayoutIV = createTableLayout({
    skipSecondHLine: true,
    paddingRight: 3.6,
    showAllBorders: true,
    hideLastRowBorders: true,
    shortenSideLines: true
});

const roundedTableLayoutV = createTableLayout({
    paddingRight: 3.6,
    showAllBorders: true,
    hideLastRowBorders: true,
    shortenSideLines: true
});

const roundedTableLayoutVI = createTableLayout({
    showAllBorders: true,
    hideLastRowBorders: true,
    shortenSideLines: true
});

const roundedTableLayoutVII = createTableLayout({
    showAllBorders: true,
    hideLastRowBorders: true,
    shortenSideLines: true
});

const roundedTableLayoutVIII = {
    hLineWidth: (i: number, node: any) => {
        if (i === 0) return 1; // Línea antes del encabezado
        if (i === 1) return 0; // Sin línea entre encabezado y datos (skipSecondHLine)
        if (i === node.table.body.length) return 0; // Sin línea después de la última fila
        return 1;
    },
    vLineWidth: (i: number, node: any) => {
        // Líneas internas mantienen su ancho normal
        if (i > 0 && i < node.table.widths.length) return 1;
        // Sin bordes izquierdo y derecho
        return 0;
    },
    hLineColor: () => COLORS.primary,
    vLineColor: () => COLORS.primary,
    hLineStyle: () => ({ dash: { length: 3, space: 2 } }),
    vLineStyle: () => ({ dash: { length: 6, space: 1 } }),
    paddingLeft: () => TABLE_CONFIG.padding.left,
    paddingRight: () => 3.6,
    paddingTop: () => TABLE_CONFIG.padding.top,
    paddingBottom: () => TABLE_CONFIG.padding.bottom,
    fillColor: (i: number) => i === 0 ? COLORS.primary : null
};

const signatureLayout = {
    hLineWidth: () => 0,
    vLineWidth: () => 0,
    paddingTop: () => 4,
    paddingBottom: () => 4,
    paddingLeft: () => 0,
    paddingRight: () => 0
};

// ==================== MARCADORES DE DEBUG ====================
const DEBUG_ENABLED = false;

const safeMarkers = {
    inicio: (nombre: string, altura?: number): Content[] => {
        if (!DEBUG_ENABLED) return [];
        const alturaText = altura ? ` | Altura: ${altura}px` : '';
        return [{
            text: `[INICIO: ${nombre}${alturaText}]`,
            fontSize: 6,
            color: 'red',
            margin: [0, 2, 0, 2] as [number, number, number, number]
        }];
    },
    fin: (nombre: string, altura?: number): Content[] => {
        if (!DEBUG_ENABLED) return [];
        const alturaText = altura ? ` | Altura: ${altura}px` : '';
        return [{
            text: `[FIN: ${nombre}${alturaText}]`,
            fontSize: 6,
            color: 'blue',
            margin: [0, 2, 0, 2] as [number, number, number, number]
        }];
    }
};

// ==================== HELPERS ====================

const createTableHeaderCanvas = (): Content => ({
    canvas: [{
        type: 'rect',
        x: 0,
        y: 0,
        w: 552,
        h: TABLE_CONFIG.headerHeight,
        r: TABLE_CONFIG.borderRadius,
        lineWidth: TABLE_CONFIG.lineWidth,
        lineColor: COLORS.primary,
        color: COLORS.primary
    }],
    margin: [0, 0, 0, 0] as [number, number, number, number]
});




///TABLA III
const circleRadius = 7.5; // tamaño del círculo
const createTableFooterCanvas = (tableWidth = 552, tableBottomY = 0): Content => {
    const height = 20; // altura del footer
    const radius = TABLE_CONFIG.borderRadius;
    const steps = 20;
    const offsetY = -0.8; // <--- mover todo arriba/abajo

    const points: { x: number; y: number }[] = [];

    // Parte superior recta
    points.push({ x: 0, y: tableBottomY + offsetY });
    points.push({ x: tableWidth, y: tableBottomY + offsetY });

    // Línea vertical derecha hasta curva
    points.push({ x: tableWidth, y: tableBottomY + height - radius + offsetY });

    // Curva inferior derecha
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        points.push({
            x: tableWidth - radius + radius * Math.cos((Math.PI / 2) * t),
            y: tableBottomY + height - radius + radius * Math.sin((Math.PI / 2) * t) + offsetY,
        });
    }

    // Línea inferior hasta curva izquierda
    points.push({ x: radius, y: tableBottomY + height + offsetY });

    // Curva inferior izquierda
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        points.push({
            x: radius * (1 - Math.cos((Math.PI / 2) * t)),
            y: tableBottomY + height - radius + radius * Math.sin((Math.PI / 2) * t) + offsetY,
        });
    }

    // Último punto esquina inferior izquierda
    points.push({ x: 0, y: tableBottomY + height - radius + offsetY });

    // --- Definir las 4 líneas verticales ---
    const lineHeight = height - 4; // altura interna de las líneas (puedes ajustar)
    const verticalLinesX = [
        tableWidth * 0.5174,
        tableWidth * 0.643,
        tableWidth * 0.7427,
        tableWidth * 0.914,
    ]; // posiciones X de las 4 líneas

    const verticalLines: any[] = verticalLinesX.map(x => ({
        type: 'line',
        x1: x,
        y1: tableBottomY + offsetY + 2,      // margen superior dentro del recuadro
        x2: x,
        y2: tableBottomY + offsetY + lineHeight, // altura de la línea
        lineWidth: 1,
        lineColor: COLORS.primary,
        dash: { length: 2, space: 2 }, // opcional: línea punteada
    }));

    return {
        canvas: [
            {
                type: 'polyline',
                points,
                lineWidth: TABLE_CONFIG.lineWidth,
                lineColor: COLORS.primary,
                dash: { length: 3, space: 2 },
                closePath: true,
            },
            // Círculo blanco en la esquina inferior izquierda
            {
                type: 'ellipse',
                x: radius,
                y: tableBottomY + height - radius + offsetY,
                r1: circleRadius,
                r2: circleRadius,
                lineWidth: 0,
                color: 'white',
            },
            // Añadir las 4 líneas verticales
            ...verticalLines,
        ],
        margin: [0, 0, 0, 0] as [number, number, number, number],
    };
};


///TABLA IV


const createTableFooterCanvasIV = (tableWidth = 552, tableBottomY = 0): Content => {
    const height = 20; // altura del footer
    const radius = TABLE_CONFIG.borderRadius;
    const steps = 20;
    const offsetY = -0.8; // <--- mover todo arriba/abajo

    const points: { x: number; y: number }[] = [];

    // Parte superior recta
    points.push({ x: 0, y: tableBottomY + offsetY });
    points.push({ x: tableWidth, y: tableBottomY + offsetY });

    // Línea vertical derecha hasta curva
    points.push({ x: tableWidth, y: tableBottomY + height - radius + offsetY });

    // Curva inferior derecha
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        points.push({
            x: tableWidth - radius + radius * Math.cos((Math.PI / 2) * t),
            y: tableBottomY + height - radius + radius * Math.sin((Math.PI / 2) * t) + offsetY,
        });
    }

    // Línea inferior hasta curva izquierda
    points.push({ x: radius, y: tableBottomY + height + offsetY });

    // Curva inferior izquierda
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        points.push({
            x: radius * (1 - Math.cos((Math.PI / 2) * t)),
            y: tableBottomY + height - radius + radius * Math.sin((Math.PI / 2) * t) + offsetY,
        });
    }

    // Último punto esquina inferior izquierda
    points.push({ x: 0, y: tableBottomY + height - radius + offsetY });

    // --- Definir las 4 líneas verticales ---
    const lineHeight = height - 4; // altura interna de las líneas (puedes ajustar)
    const verticalLinesX = [
        tableWidth * 0.597121,
        tableWidth * 0.6967,
        tableWidth * 0.869,
    ]; // posiciones X de las 4 líneas

    const verticalLines: any[] = verticalLinesX.map(x => ({
        type: 'line',
        x1: x,
        y1: tableBottomY + offsetY + 2,      // margen superior dentro del recuadro
        x2: x,
        y2: tableBottomY + offsetY + lineHeight, // altura de la línea
        lineWidth: 1,
        lineColor: COLORS.primary,
        dash: { length: 2, space: 2 }, // opcional: línea punteada
    }));

    return {
        canvas: [
            {
                type: 'polyline',
                points,
                lineWidth: TABLE_CONFIG.lineWidth,
                lineColor: COLORS.primary,
                dash: { length: 3, space: 2 },
                closePath: true,
            },
            // Círculo blanco en la esquina inferior izquierda
            {
                type: 'ellipse',
                x: radius,
                y: tableBottomY + height - radius + offsetY,
                r1: circleRadius,
                r2: circleRadius,
                lineWidth: 0,
                color: 'white',
            },
            // Añadir las 4 líneas verticales
            ...verticalLines,
        ],
        margin: [0, 0, 0, 0] as [number, number, number, number],
    };
};


const createTableFooterCanvasV = (tableWidth = 552, tableBottomY = 0): Content => {
    const height = 20; // altura del footer
    const radius = TABLE_CONFIG.borderRadius;
    const steps = 20;
    const offsetY = -0.8; // <--- mover todo arriba/abajo

    const points: { x: number; y: number }[] = [];

    // Parte superior recta
    points.push({ x: 0, y: tableBottomY + offsetY });
    points.push({ x: tableWidth, y: tableBottomY + offsetY });

    // Línea vertical derecha hasta curva
    points.push({ x: tableWidth, y: tableBottomY + height - radius + offsetY });

    // Curva inferior derecha
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        points.push({
            x: tableWidth - radius + radius * Math.cos((Math.PI / 2) * t),
            y: tableBottomY + height - radius + radius * Math.sin((Math.PI / 2) * t) + offsetY,
        });
    }

    // Línea inferior hasta curva izquierda
    points.push({ x: radius, y: tableBottomY + height + offsetY });

    // Curva inferior izquierda
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        points.push({
            x: radius * (1 - Math.cos((Math.PI / 2) * t)),
            y: tableBottomY + height - radius + radius * Math.sin((Math.PI / 2) * t) + offsetY,
        });
    }

    // Último punto esquina inferior izquierda
    points.push({ x: 0, y: tableBottomY + height - radius + offsetY });

    // --- Definir las 4 líneas verticales ---
    const lineHeight = height - 4; // altura interna de las líneas (puedes ajustar)
    const verticalLinesX = [
        tableWidth * 0.7696,
        tableWidth * 0.859,
    ]; // posiciones X de las 4 líneas

    const verticalLines: any[] = verticalLinesX.map(x => ({
        type: 'line',
        x1: x,
        y1: tableBottomY + offsetY + 2,      // margen superior dentro del recuadro
        x2: x,
        y2: tableBottomY + offsetY + lineHeight, // altura de la línea
        lineWidth: 1,
        lineColor: COLORS.primary,
        dash: { length: 2, space: 2 }, // opcional: línea punteada
    }));

    return {
        canvas: [
            {
                type: 'polyline',
                points,
                lineWidth: TABLE_CONFIG.lineWidth,
                lineColor: COLORS.primary,
                dash: { length: 3, space: 2 },
                closePath: true,
            },
            // Círculo blanco en la esquina inferior izquierda
            {
                type: 'ellipse',
                x: radius,
                y: tableBottomY + height - radius + offsetY,
                r1: circleRadius,
                r2: circleRadius,
                lineWidth: 0,
                color: 'white',
            },
            // Añadir las 4 líneas verticales
            ...verticalLines,
        ],
        margin: [0, 0, 0, 0] as [number, number, number, number],
    };
};

const createTableFooterCanvasVI = (tableWidth = 552, tableBottomY = 0): Content => {
    const height = 20; // altura del footer
    const radius = TABLE_CONFIG.borderRadius;
    const steps = 20;
    const offsetY = -0.8; // <--- mover todo arriba/abajo

    const points: { x: number; y: number }[] = [];

    // Parte superior recta
    points.push({ x: 0, y: tableBottomY + offsetY });
    points.push({ x: tableWidth, y: tableBottomY + offsetY });

    // Línea vertical derecha hasta curva
    points.push({ x: tableWidth, y: tableBottomY + height - radius + offsetY });

    // Curva inferior derecha
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        points.push({
            x: tableWidth - radius + radius * Math.cos((Math.PI / 2) * t),
            y: tableBottomY + height - radius + radius * Math.sin((Math.PI / 2) * t) + offsetY,
        });
    }

    // Línea inferior hasta curva izquierda
    points.push({ x: radius, y: tableBottomY + height + offsetY });

    // Curva inferior izquierda
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        points.push({
            x: radius * (1 - Math.cos((Math.PI / 2) * t)),
            y: tableBottomY + height - radius + radius * Math.sin((Math.PI / 2) * t) + offsetY,
        });
    }

    // Último punto esquina inferior izquierda
    points.push({ x: 0, y: tableBottomY + height - radius + offsetY });

    // --- Definir las 4 líneas verticales ---
    const lineHeight = height - 4; // altura interna de las líneas (puedes ajustar)
    const verticalLinesX = [
        tableWidth * 0.6967,
    ]; // posiciones X de las 4 líneas

    const verticalLines: any[] = verticalLinesX.map(x => ({
        type: 'line',
        x1: x,
        y1: tableBottomY + offsetY + 2,      // margen superior dentro del recuadro
        x2: x,
        y2: tableBottomY + offsetY + lineHeight, // altura de la línea
        lineWidth: 1,
        lineColor: COLORS.primary,
        dash: { length: 2, space: 2 }, // opcional: línea punteada
    }));

    return {
        canvas: [
            {
                type: 'polyline',
                points,
                lineWidth: TABLE_CONFIG.lineWidth,
                lineColor: COLORS.primary,
                dash: { length: 3, space: 2 },
                closePath: true,
            },
            // Círculo blanco en la esquina inferior izquierda
            {
                type: 'ellipse',
                x: radius,
                y: tableBottomY + height - radius + offsetY,
                r1: circleRadius,
                r2: circleRadius,
                lineWidth: 0,
                color: 'white',
            },
            // Añadir las 4 líneas verticales
            ...verticalLines,
        ],
        margin: [0, 0, 0, 0] as [number, number, number, number],
    };
};

const createTableFooterCanvasVII = (tableWidth = 552, tableBottomY = 0): Content => {
    const height = 20; // altura del footer
    const radius = TABLE_CONFIG.borderRadius;
    const steps = 20;
    const offsetY = -0.8; // <--- mover todo arriba/abajo

    const points: { x: number; y: number }[] = [];

    // Parte superior recta
    points.push({ x: 0, y: tableBottomY + offsetY });
    points.push({ x: tableWidth, y: tableBottomY + offsetY });

    // Línea vertical derecha hasta curva
    points.push({ x: tableWidth, y: tableBottomY + height - radius + offsetY });

    // Curva inferior derecha
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        points.push({
            x: tableWidth - radius + radius * Math.cos((Math.PI / 2) * t),
            y: tableBottomY + height - radius + radius * Math.sin((Math.PI / 2) * t) + offsetY,
        });
    }

    // Línea inferior hasta curva izquierda
    points.push({ x: radius, y: tableBottomY + height + offsetY });

    // Curva inferior izquierda
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        points.push({
            x: radius * (1 - Math.cos((Math.PI / 2) * t)),
            y: tableBottomY + height - radius + radius * Math.sin((Math.PI / 2) * t) + offsetY,
        });
    }

    // Último punto esquina inferior izquierda
    points.push({ x: 0, y: tableBottomY + height - radius + offsetY });

    // --- Definir las 4 líneas verticales ---
    const lineHeight = height - 4; // altura interna de las líneas (puedes ajustar)
    const verticalLinesX = [
        tableWidth * 0.8381,
    ]; // posiciones X de las 4 líneas

    const verticalLines: any[] = verticalLinesX.map(x => ({
        type: 'line',
        x1: x,
        y1: tableBottomY + offsetY + 2,      // margen superior dentro del recuadro
        x2: x,
        y2: tableBottomY + offsetY + lineHeight, // altura de la línea
        lineWidth: 1,
        lineColor: COLORS.primary,
        dash: { length: 2, space: 2 }, // opcional: línea punteada
    }));

    return {
        canvas: [
            {
                type: 'polyline',
                points,
                lineWidth: TABLE_CONFIG.lineWidth,
                lineColor: COLORS.primary,
                dash: { length: 3, space: 2 },
                closePath: true,
            },
            // Círculo blanco en la esquina inferior izquierda
            {
                type: 'ellipse',
                x: radius,
                y: tableBottomY + height - radius + offsetY,
                r1: circleRadius,
                r2: circleRadius,
                lineWidth: 0,
                color: 'white',
            },
            // Añadir las 4 líneas verticales
            ...verticalLines,
        ],
        margin: [0, 0, 0, 0] as [number, number, number, number],
    };
};

const createTableFooterCanvasVIII = (tableWidth = 552, tableBottomY = 0): Content => {
    const height = 60; // altura del recuadro
    const radius = TABLE_CONFIG.borderRadius; // radio del borde redondeado
    const offsetY = -58; // posición vertical

    return {
        canvas: [
            {
                type: 'rect',
                x: 0,
                y: tableBottomY + offsetY,
                w: tableWidth,
                h: height,
                r: radius, // 🔹 redondea las 4 esquinas
                lineWidth: TABLE_CONFIG.lineWidth,
                lineColor: COLORS.primary,
                dash: { length: 3, space: 2 }, // línea discontinua (puedes quitarla si quieres continua)
            },
        ],
        margin: [0, -2, 0, 0] as [number, number, number, number],
    };
};




interface LineCanvasConfig {
    canvas: Array<{
        type: 'line';
        x1: number;
        y1: number;
        x2: number;
        y2: number;
        lineWidth: number;
        lineColor: string;
    }>;
    margin: [number, number, number, number];
}

const createLineCanvas = (color: string = COLORS.border): LineCanvasConfig => ({
    canvas: [{
        type: 'line',
        x1: 0,
        y1: 0,
        x2: 552,
        y2: 0,
        lineWidth: 1,
        lineColor: color
    }],
    margin: [0, 0, 0, 0]
});

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-BO', {
        style: 'currency',
        currency: 'BOB',
    }).format(value);
};

const formatNumber = (value: number) => {
    return new Intl.NumberFormat('es-BO', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value);
};

const buildFullName = (datos: any) => {
    const { nombres, paterno, materno, apellidoCasada } = datos;
    const nombreCompleto = `${nombres} ${paterno || ''} ${materno || ''}`.trim();
    return apellidoCasada ? `${nombreCompleto} de ${apellidoCasada}` : nombreCompleto;
};

const buildAddress = (direccion: any) => {
    const calle = direccion?.calle?.trim() || '';
    const avenida = direccion?.avenida?.trim() || '';
    let numeroDomicilio = direccion?.numeroDomicilio?.trim() || '';

    numeroDomicilio = numeroDomicilio.replace(/^#+|#+$/g, '');

    let address = '';
    if (calle && avenida) {
        address = `${calle}, ${avenida}`;
    } else if (calle) {
        address = calle;
    } else if (avenida) {
        address = avenida;
    }

    if (numeroDomicilio) {
        address += address ? ` #${numeroDomicilio}` : `#${numeroDomicilio}`;
    }

    return address;
};

const createInstructions = (texts: string[]) => {
    return texts.map(text => ({
        text: `(*) ${text}`,
        style: 'text'
    }));
};

// ==================== FUNCIÓN PRINCIPAL ====================
export const getDeclaracionJuradaByIDReport = (
    values: Omit<DeclaracionData, '_id' | '__v'>
): TDocumentDefinitions => {

    const {
        datosPersonales,
        actividadDocente,
        actividadExtraUniversitaria,
        actividadAdministrativa,
        profesionalJubilado,
        otraInformacion,
        compatibilidadSumatoria
    } = values;

    const docDefinition: TDocumentDefinitions = {
        pageSize: 'LEGAL',
        styles: style,
        background: fondoHojaPapel,
        header: headerSection({
            showLogo: false,
            showDate: false,
        }),
        footer: (currentPage, pageCount, pageSize) => {
            const username = buildFullName(datosPersonales);
            return footerSection(currentPage, pageCount, pageSize, username);
        },
        info: {
            title: 'Declaración Jurada',
            author: 'Área de Sistemas',
            subject: 'Declaración jurada de la Universidad Pública del Alto',
            keywords: 'declaracion, jurada, teamPSG, upea, sistema',
            creator: 'Área de Sistemas',
            producer: 'pdfmake',
        },
        pageMargins: [30, 80, 30, 40],
        content: [
            // HEADER CON LÍNEAS
            {
                stack: [
                    {
                        canvas: createLineCanvas().canvas,
                        margin: [0, 0, 0, 5] as [number, number, number, number]
                    },
                    {
                        text: `DECLARACIÓN JURADA DE DOBLE PERCEPCIÓN, COMPATIBILIDAD DE HORARIOS Y REMUNERACIÓN MÁXIMA PERMITIDA.\nMES DECLARADO ${DateFormatter.getDateCabecera(new Date())}`,
                        style: 'header',
                        fontSize: 9,
                        alignment: 'center'
                    },
                    {
                        canvas: createLineCanvas().canvas,
                        margin: [0, 5, 0, 0] as [number, number, number, number]
                    }
                ],
                margin: [0, 0, 0, 10] as [number, number, number, number]
            },

            // I. MARCO LEGAL
            { text: 'I. MARCO LEGAL:', style: 'titleDos' },
            {
                text: 'De conformidad al Decreto Supremo N° 5301, mediante ley 1613 del 01 de enero de 2025, aprueba el Presupuesto General del Estado, para su vigilancia durante la Gestión Fiscal del 1 de Enero al 31 de Diciembre de 2025 y que conforme se establece lo siguiente:',
                style: 'text'
            },
            { text: 'Articulo 38. (Remuneración máxima en el sector público):', style: 'titleTres' },
            {
                columns: [
                    { text: 'I.', width: 25, style: 'numeroRomano' },
                    {
                        text: 'Si los ingresos son similares o exceden a la remuneración máxima permitida, las áreas administrativas - financieras de las entidades contratantes verificarán la adecuación de las remuneraciones percibidas hasta el límite fijado por Ley.',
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
                        text: 'Los montos excedentarios a la remuneración máxima establecida para el sector público, constituyen deudas imprescriptibles por daño económico al Estado, cuya recuperación corresponde ser efectuada institucionalmente por la MAE de la entidad contratante.',
                        width: '*',
                        style: 'text'
                    }
                ],
                margin: [0, 0, 0, 0]
            },
            { text: 'Articulo 39. (Doble Percepción):', style: 'titleTres' },
            {
                columns: [
                    { text: 'I.', width: 25, style: 'numeroRomano' },
                    {
                        text: 'Independientemente de la fuente de financiamiento, tipo de contrato y modalidad de pago, se prohíbe la doble percepción de remuneraciones por concepto de ingresos como servidor público o consultor de línea y simultáneamente percibir renta como titular del Sistema de Reparto, dietas, honorarios por servicios de consultoría de línea o producto, u otros pagos por prestación de servicios con cargo a recursos públicos.',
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
                        text: 'Las entidades públicas a fin de evitar la doble percepción con recursos públicos, deberán contar con una nota escrita de sus servidores y consultores de línea, que certifique la no percepción de otras remuneraciones con recursos públicos, la misma que tendrá carácter de Declaración Jurada, con excepción de los permitidos por la Ley. En caso que el Ministerio de Economía y Finanzas Públicas identifique doble percepción y notifique a las entidades, las mismas deberán tomar acciones para evitar la doble percepción.',
                        width: '*',
                        style: 'text'
                    }
                ],
                margin: [0, 0, 0, 0]
            },
            {
                text: 'Por la presente declaración jurada hago conocer a la Decanatura de Área, Dirección Administrativa Financiera, Dirección de Asesoría Jurídica, Auditoría Interna y a la Dirección de Recursos Humanos de la Universidad Pública de El Alto, que desarrollo las siguientes actividades:',
                style: 'text',
                alignment: 'justify',
                margin: [0, 10, 0, 8]
            },

            // II. DATOS PERSONALES
            {
                text: 'II. DATOS PERSONALES:',
                style: 'titleDos',
                margin: [0, 2, 0, 0] as [number, number, number, number]
            },
            {
                stack: [
                    {
                        canvas: [{
                            type: 'rect',
                            x: 0, y: 0, w: 552, h: 82,
                            r: 8,
                            lineWidth: 1,
                            lineColor: COLORS.border,
                            dash: { length: 3, space: 2 }
                        }],
                        margin: [0, 0, 0, 0] as [number, number, number, number]
                    },
                    {
                        columns: [
                            // Columna Izquierda
                            {
                                stack: [
                                    {
                                        columns: [
                                            { text: 'NOMBRES Y APELLIDOS:', style: 'label', width: 'auto', noWrap: true },
                                            {
                                                text: buildFullName(datosPersonales),
                                                style: 'data',
                                                width: '*',
                                                margin: [5, 0, 0, 0] as [number, number, number, number],
                                                noWrap: false
                                            }
                                        ],
                                        margin: [0, 0, 0, 0],
                                        columnGap: 3,
                                        lineHeight: 1.7
                                    },
                                    {
                                        columns: [
                                            { text: 'TIPO DE DOCUMENTO:', style: 'label', width: 'auto', noWrap: true },
                                            {
                                                text: datosPersonales.documentoIdentidad.tipo,
                                                style: 'data',
                                                width: '*',
                                                margin: [5, 0, 0, 0]
                                            }
                                        ],
                                        margin: [0, 0, 0, 0],
                                        columnGap: 3,
                                        lineHeight: 1.7
                                    },
                                    {
                                        columns: [
                                            { text: 'DIRECCIÓN:', style: 'label', width: 'auto', noWrap: true },
                                            {
                                                text: datosPersonales.direccion ?? '',
                                                style: 'data',
                                                width: '*',
                                                margin: [5, 0, 0, 0]
                                            }
                                        ],
                                        margin: [0, 0, 0, 0],
                                        columnGap: 3,
                                        lineHeight: 1.7
                                    },
                                    // {
                                    //     columns: [
                                    //         { text: 'CALLE/AVENIDA:', style: 'label', width: 'auto', noWrap: true },
                                    //         {
                                    //             text: buildAddress(datosPersonales.direccion),
                                    //             style: 'data',
                                    //             width: '*',
                                    //             margin: [5, 0, 0, 0]
                                    //         }
                                    //     ],
                                    //     margin: [0, 0, 0, 0],
                                    //     columnGap: 3,
                                    //     lineHeight: 1.7
                                    // },
                                    {
                                        columns: [
                                            { text: 'CORREO ELECTRÓNICO INSTITUCIONAL / PERSONAL:', style: 'label', width: 'auto', noWrap: true },
                                            {
                                                text: datosPersonales.correoElectronico ?? datosPersonales.telefonoDomicilio ?? '',
                                                style: 'data',
                                                width: '*',
                                                margin: [5, 0, 0, 0]
                                            }
                                        ],
                                        margin: [0, 0, 0, 0],
                                        columnGap: 3,
                                        lineHeight: 1.7
                                    }
                                ],
                                width: '48%',
                                margin: [8, 0, 0, 0]
                            },
                            // Columna Derecha
                            {
                                stack: [
                                    {
                                        columns: [
                                            { text: 'FECHA DE NACIMIENTO:', style: 'label', width: 'auto', noWrap: true },
                                            {
                                                text: DateFormatter.getDate(datosPersonales.fechaNacimiento),
                                                style: 'data',
                                                width: '*',
                                                margin: [5, 0, 0, 0],
                                                noWrap: true
                                            }
                                        ],
                                        margin: [0, 0, 0, 0],
                                        columnGap: 3,
                                        lineHeight: 1.7
                                    },
                                    {
                                        columns: [
                                            { text: 'NÚMERO DE CI:', style: 'label', width: 'auto', noWrap: true },
                                            {
                                                text: `${datosPersonales.documentoIdentidad.numero} ${datosPersonales.documentoIdentidad.expedido ?? ''}`,
                                                style: 'data',
                                                width: '*',
                                                margin: [5, 0, 0, 0],
                                                noWrap: true
                                            }
                                        ],
                                        margin: [0, 0, 0, 0],
                                        columnGap: 3,
                                        lineHeight: 1.7
                                    },
                                    {
                                        columns: [
                                            { text: 'NÚMERO CELULAR:', style: 'label', width: 'auto', noWrap: true },
                                            {
                                                text: datosPersonales.celular ?? '',
                                                style: 'data',
                                                width: '*',
                                                margin: [5, 0, 0, 0],
                                                noWrap: true
                                            }
                                        ],
                                        margin: [0, 0, 0, 0],
                                        columnGap: 3,
                                        lineHeight: 1.7
                                    },
                                    // {
                                    //     columns: [
                                    //         { text: 'URBANIZACIÓN:', style: 'label', width: 'auto', noWrap: true },
                                    //         {
                                    //             text: datosPersonales.direccion?.urbanizacion ?? '',
                                    //             style: 'data',
                                    //             width: '*',
                                    //             margin: [5, 0, 0, 0],
                                    //             noWrap: true
                                    //         }
                                    //     ],
                                    //     margin: [0, 0, 0, 0],
                                    //     columnGap: 3,
                                    //     lineHeight: 1.7
                                    // }
                                ],
                                width: '48%',
                                margin: [111, 0, 0, 0]
                            }
                        ],
                        margin: [MARGINS.columnInternalLeft, MARGINS.columnInternalRight, 10, 8]
                    }
                ],
                margin: [0, 6, 0, 5]
            },

            // III. ACTIVIDAD DOCENTE
            {
                text: 'III. ACTIVIDAD DOCENTE Y/O ADMINISTRATIVA EN LA UPEA:',
                style: 'titleDos',
                margin: [0, -5, 0, 8] as [number, number, number, number]
            },
            ...safeMarkers.inicio('TABLA_DOCENTE'),
            {
                stack: [
                    createTableHeaderCanvas(),
                    {
                        layout: roundedTableLayoutWithBorders,
                        table: {
                            widths: [120.8, 55, 65, 55, 40, 80, 33.2],
                            body: [
                                [
                                    { text: 'DEPENDENCIA,\nDECANATURA, ÁREA O\nADMINISTRATIVA', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'CARRERA O\nINSTITUTO', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'MATERIA/SIGLA O\nCARGO\nADMINISTRATIVO', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'CATEGORÍA', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'CARGA\nHORARIA', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'DÍAS', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'TOTAL\nGANADO\n(Bs)', bold: true, fontSize: 7, alignment: 'center' }
                                ],
                                ...actividadDocente?.map((actividad) => [
                                    { text: actividad.dependenciaDecanaturaArea || '', fontSize: 6.5 },
                                    { text: actividad.carreraInstituto || '', fontSize: 6.5 },
                                    { text: actividad.materiaSigla || '', fontSize: 6.5 },
                                    { text: actividad.categoriaDocente || '', fontSize: 6.5 },
                                    { text: actividad.cargaHoraria || '', fontSize: 6.5, alignment: 'center' },
                                    {
                                        text: actividad.horarios?.map(h => `${h.dia ?? ""}: ${h.inicio ?? ""} - ${h.fin ?? ""}`).join("\n") || "",
                                        fontSize: 6.5
                                    },
                                    { text: actividad.totalGanadoBs ?? 0, fontSize: 6.5, alignment: 'right' }
                                ]) ?? [],
                                (actividadDocente?.length ?? 0) > 0 ? [
                                    { text: 'TOTAL:', bold: true, colSpan: 3, alignment: 'right', fontSize: 8 },
                                    {},
                                    {},
                                    {},
                                    {
                                        text: (actividadDocente ?? []).reduce((acc, act) => acc + (act.cargaHoraria ?? 0), 0) || 0,
                                        bold: true,
                                        alignment: 'center',
                                        fontSize: 8
                                    },
                                    { text: '' },
                                    {
                                        text: formatCurrency((actividadDocente ?? []).reduce((acc, act) => acc + (act.totalGanadoBs ?? 0), 0) || 0),
                                        bold: true,
                                        alignment: 'center',
                                        fontSize: 8
                                    }
                                ] : [
                                    { text: 'No aplica', bold: true, alignment: 'center', fontSize: 8, colSpan: 7 },
                                    '', '', '', '', '', ''
                                ]
                            ]
                        },
                        margin: [0, MARGINS.contentVerticalOffset, 0, 0] as [number, number, number, number]
                    },
                    createTableFooterCanvas(),
                ],
                margin: [0, 0, 0, 23]
            } as any,
            ...safeMarkers.fin('TABLA_DOCENTE'),
            ...createInstructions([
                'Adjuntar boleta de pago',
                'Debe incluir cursos extracurriculares.'
            ]),

            // IV. ACTIVIDAD EXTRA UNIVERSITARIA
            {
                text: 'IV. ACTIVIDAD EXTRA UNIVERSITARIA:',
                style: 'titleDos',
                margin: [0, 10, 0, 8] as [number, number, number, number]
            },
            ...safeMarkers.inicio('TABLA_EXTRA_UNIVERSITARIA'),
            {
                stack: [
                    createTableHeaderCanvas(),
                    {
                        layout: roundedTableLayoutIV,
                        table: {
                            widths: [150.5, 85, 50, 40, 80.5, 58],
                            body: [
                                [
                                    { text: 'NOMBRE DE LA INSTITUCIÓN PÚBLICA O PRIVADA', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'NIVEL O CARGO OCUPACIONAL', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'ACTIVIDAD PÚBLICA O PRIVADA', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'CARGA HORARIA', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'TIEMPO COMPLETO / MEDIO TIEMPO O CARGA HORARIA', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'TOTAL GANADO(Bs)', bold: true, fontSize: 7, alignment: 'center' }
                                ],
                                ...(actividadExtraUniversitaria && actividadExtraUniversitaria.length > 0
                                    ? actividadExtraUniversitaria.map((actividad) => [
                                        { text: actividad.nombreInstitucion || '', fontSize: 6.5 },
                                        { text: actividad.nivelCargoOcupacional || '', fontSize: 6.5 },
                                        { text: actividad.actividadPublicaPrivada || '', fontSize: 6.5 },
                                        { text: actividad.cargaHoraria || '', fontSize: 6.5, alignment: 'center' },
                                        {
                                            text: actividad.horarios?.map(h => `${h.dia ?? ""}: ${h.inicio ?? ""} - ${h.fin ?? ""}`).join("\n") || "",
                                            fontSize: 6.5
                                        },
                                        { text: formatNumber(actividad.totalGanado ?? 0), fontSize: 6.5, alignment: 'right' }
                                    ])
                                    : []
                                ),
                                ...(actividadExtraUniversitaria && actividadExtraUniversitaria.length > 0
                                    ? [[
                                        { text: 'TOTAL:', bold: true, colSpan: 3, alignment: 'right', fontSize: 8 },
                                        {},
                                        {},
                                        {
                                            text: actividadExtraUniversitaria.reduce((acc, act) => acc + (act.cargaHoraria ?? 0), 0),
                                            bold: true,
                                            alignment: 'center',
                                            fontSize: 8
                                        },
                                        { text: '' },
                                        {
                                            text: formatCurrency(actividadExtraUniversitaria.reduce((acc, act) => acc + (act.totalGanado ?? 0), 0)),
                                            bold: true,
                                            alignment: 'right',
                                            fontSize: 8
                                        }
                                    ]]
                                    : [[
                                        { text: 'No aplica', bold: true, alignment: 'center', fontSize: 8, colSpan: 6 },
                                        '', '', '', '', ''
                                    ]]
                                )
                            ]
                        },
                        margin: [0, MARGINS.contentVerticalOffset, 0, 0] as [number, number, number, number]
                    },
                    createTableFooterCanvasIV(),
                ],
                margin: [0, 0, 0, 19] as [number, number, number, number]
            },
            ...safeMarkers.fin('TABLA_EXTRA_UNIVERSITARIA'),
            ...createInstructions([
                'Adjuntar fotocopia de Boleta de Pago o Certificación del total ganado en el caso del sector publico.',
                'Adjuntar Contrato suscrito o Memorándum de designación. Incluye para Personal de Planta. Eventual o Consultorías, incluyen consultorías en línea y por producto suscritas con otra entidades públicas.'
            ]),

            // V. ACTIVIDAD ADMINISTRATIVA
            {
                text: 'V. ACTIVIDAD ADMINISTRATIVA EN OTRAS INSTITUCIONES PÚBLICAS O DEL SECTOR PRIVADO:',
                style: 'titleDos',
                margin: [0, 10, 0, 8] as [number, number, number, number]
            },
            ...safeMarkers.inicio('TABLA_ADMINISTRATIVA'),
            {
                stack: [
                    createTableHeaderCanvas(),
                    {
                        layout: roundedTableLayoutV,
                        table: {
                            widths: [130.8, 85, 70, 80, 35, 63],
                            body: [
                                [
                                    { text: 'NOMBRE DE LA INSTITUCIÓN PÚBLICA O PRIVADA', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'NIVEL O CARGO OCUPACIONAL', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'ACTIVIDAD PÚBLICA O PRIVADA', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'DÍAS Y HORARIO DE FUNCIONES', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'CARGA HORARIA T / C M / T', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'TOTAL GANADO SOLO INST.PÚBLICAS(Bs)', bold: true, fontSize: 7, alignment: 'center' }
                                ],
                                ...(actividadAdministrativa && actividadAdministrativa.length > 0
                                    ? actividadAdministrativa.map((actividad) => [
                                        { text: actividad.nombreInstitucion || '', fontSize: 6.5 },
                                        { text: actividad.nivelCargoOcupacional || '', fontSize: 6.5 },
                                        { text: actividad.actividadPublicaPrivada || '', fontSize: 6.5 },
                                        {
                                            text: actividad.horarios?.map(h => `${h.dia ?? ""}: ${h.inicio ?? ""} - ${h.fin ?? ""}`).join("\n") || "",
                                            fontSize: 6.5
                                        },
                                        { text: actividad.cargaHoraria || '', fontSize: 6.5, alignment: 'center' },
                                        { text: formatNumber(actividad.totalGanado ?? 0), fontSize: 6.5, alignment: 'right' }
                                    ])
                                    : []
                                ),
                                ...(actividadAdministrativa && actividadAdministrativa.length > 0
                                    ? [[
                                        { text: 'TOTAL:', bold: true, colSpan: 4, alignment: 'right', fontSize: 8 },
                                        {},
                                        {},
                                        {},
                                        {
                                            text: actividadAdministrativa.reduce((acc, act) => acc + (act.cargaHoraria ?? 0), 0),
                                            bold: true,
                                            alignment: 'center',
                                            fontSize: 8
                                        },
                                        {
                                            text: formatCurrency(actividadAdministrativa.reduce((acc, act) => acc + (act.totalGanado ?? 0), 0)),
                                            bold: true,
                                            alignment: 'right',
                                            fontSize: 8
                                        }
                                    ]]
                                    : [[
                                        { text: 'No aplica', bold: true, alignment: 'center', fontSize: 8, colSpan: 6 },
                                        '', '', '', '', ''
                                    ]]
                                )
                            ]
                        },
                        margin: [0, MARGINS.contentVerticalOffset, 0, 0] as [number, number, number, number]
                    },
                    createTableFooterCanvasV(),
                ],
                margin: [0, 0, 0, 19] as [number, number, number, number]
            },
            ...safeMarkers.fin('TABLA_ADMINISTRATIVA'),
            ...createInstructions([
                'Adjuntar fotocopia de Boleta de Pago o Certificación del total ganado en el caso del sector público.',
                'Adjuntar contrato suscrito o Memorándum de designación. Incluye para Personal de Planta, Eventual o Consultorías, incluyen consultorías en línea y por producto suscritas con otras entidades públicas.'
            ]),

            // VI. PROFESIONAL JUBILADO
            {
                text: 'VI. PROFESIONAL JUBILADO:',
                style: 'titleDos',
                margin: [0, 10, 0, 8] as [number, number, number, number]
            },
            ...safeMarkers.inicio('TABLA_PROFESIONAL_JUBILADO'),
            {
                stack: [
                    createTableHeaderCanvas(),
                    {
                        layout: roundedTableLayoutVI,
                        table: {
                            widths: [160, 95, 85, 152.5],
                            body: [
                                [
                                    { text: 'NOMBRE DE LA INSTITUCIÓN PÚBLICA O PRIVADA', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'NIVEL / CARGO', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'FECHA DE JUBILACIÓN', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'MONTO SOLO TITULAR SENASIR COMPENSACIÓN DE COTIZACIÓN CCM MENSUAL(Bs.)', bold: true, fontSize: 7, alignment: 'center' }
                                ],
                                ...(profesionalJubilado && profesionalJubilado.length > 0
                                    ? profesionalJubilado.map((actividad) => [
                                        { text: actividad.nombreInstitucion || '', fontSize: 6.5 },
                                        { text: actividad.nivelCargo || '', fontSize: 6.5 },
                                        { text: actividad.fechaDeJubilacion ? DateFormatter.getDate(actividad.fechaDeJubilacion) : '', fontSize: 6.5 },
                                        { text: formatNumber(actividad.montoTitular ?? 0), fontSize: 6.5, alignment: 'right' }
                                    ])
                                    : []
                                ),
                                ...(profesionalJubilado && profesionalJubilado.length > 0
                                    ? [[
                                        { text: 'TOTAL:', bold: true, colSpan: 3, alignment: 'right', fontSize: 8 },
                                        {},
                                        {},
                                        {
                                            text: formatCurrency(profesionalJubilado.reduce((acc, act) => acc + (act.montoTitular ?? 0), 0)),
                                            bold: true,
                                            alignment: 'right',
                                            fontSize: 8
                                        }
                                    ]]
                                    : [[
                                        { text: 'No aplica', bold: true, alignment: 'center', fontSize: 8, colSpan: 4 },
                                        '', '', ''
                                    ]]
                                )
                            ]
                        },
                        margin: [0, MARGINS.contentVerticalOffset, 0, 0] as [number, number, number, number]
                    },
                    createTableFooterCanvasVI(),
                ],
                margin: [-1, 0, 0, 19] as [number, number, number, number]
            },
            ...safeMarkers.fin('TABLA_PROFESIONAL_JUBILADO'),
            ...createInstructions([
                'Solo para Docentes Jubilados',
                'Adjuntar fotocopia de boleta de Renta'
            ]),

            // VII. OTRA INFORMACIÓN
            {
                text: 'VII. OTRA INFORMACIÓN DE ADECUACIÓN SALARIAL, DE CARGA HORARIA U HORARIOS DE TRABAJO:',
                style: 'titleDos',
                margin: [0, 10, 0, 8] as [number, number, number, number]
            },
            ...safeMarkers.inicio('TABLA_OTRA_INFORMACION'),
            {
                stack: [
                    createTableHeaderCanvas(),
                    {
                        layout: roundedTableLayoutVII,
                        table: {
                            widths: [248, 85, 85, 75.2],
                            body: [
                                [
                                    { text: 'DESCRIPCIÓN DE LA FORMA DE ADECUACIÓN EFECTUADA U OTRA INFORMACIÓN DE LA PRESENTE DECLARACIÓN JURADA', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'INSTITUCIÓN', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'DOCUMENTO DE RESPALDO DE LA ADECUACIÓN', bold: true, fontSize: 7, alignment: 'center' },
                                    { text: 'MONTO DESCUENTO CUT(Bs.)', bold: true, fontSize: 7, alignment: 'center' }
                                ],
                                ...(otraInformacion && otraInformacion.length > 0
                                    ? otraInformacion.map((actividad) => [
                                        { text: actividad.descripcionAdecuacion || '', fontSize: 6.5 },
                                        { text: actividad.institucion || '', fontSize: 6.5 },
                                        { text: actividad.documentoRespaldo || '', fontSize: 6.5 },
                                        { text: formatNumber(actividad.montoDescuento ?? 0), fontSize: 6.5, alignment: 'right' }
                                    ])
                                    : []
                                ),
                                ...(otraInformacion && otraInformacion.length > 0
                                    ? [[
                                        { text: 'TOTAL:', bold: true, colSpan: 3, alignment: 'right', fontSize: 8 },
                                        {},
                                        {},
                                        {
                                            text: formatCurrency(otraInformacion.reduce((acc, act) => acc + (act.montoDescuento ?? 0), 0)),
                                            bold: true,
                                            alignment: 'right',
                                            fontSize: 8
                                        }
                                    ]]
                                    : [[
                                        { text: 'No aplica', bold: true, alignment: 'center', fontSize: 8, colSpan: 4 },
                                        '', '', ''
                                    ]]
                                )
                            ]
                        },
                        margin: [0, MARGINS.contentVerticalOffset, 0, 0] as [number, number, number, number]
                    },
                    createTableFooterCanvasVII(),
                ],
                margin: [0, 0, 0, 19] as [number, number, number, number]
            },
            ...safeMarkers.fin('TABLA_OTRA_INFORMACION'),
            ...createInstructions([
                'Adjuntar el documento que demuestra la adecuación',
                'Adjuntar fotocopia de Boleta de Pago',
                'Describir si existe alguna otra información para los verificadores de la presente declaración Jurada.'
            ]),

            // // VIII. COMPATIBILIDAD Y SUMATORIA
            // {
            //     text: 'VIII. COMPATIBILIDAD Y SUMATORIA:',
            //     style: 'titleDos',
            //     margin: [0, 10, 0, 8] as [number, number, number, number]
            // },
            // ...safeMarkers.inicio('TABLA_COMPATIBILIDAD'),
            // {
            //     stack: [
            //         createTableHeaderCanvas(),
            //         {
            //             layout: roundedTableLayoutVIII,
            //             table: {
            //                 widths: [130, 130, 136, 99],
            //                 body: [
            //                     [
            //                         { text: 'COMPATIBILIDAD DE HORARIOS', bold: true, fontSize: 7, alignment: 'center' },
            //                         { text: 'COMPATIBILIDAD DE CARGA HORARIA', bold: true, fontSize: 7, alignment: 'center' },
            //                         { text: 'COMPATIBILIDAD SALARIAL', bold: true, fontSize: 7, alignment: 'center' },
            //                         { text: 'SUMATORIA DE TOTAL GANADO SECTOR PÚBLICO (Bs.)', bold: true, fontSize: 7, alignment: 'center' }
            //                     ],
            //                     [
            //                         { text: compatibilidadSumatoria?.compatibilidadHorario || '', fontSize: 6.5 },
            //                         { text: compatibilidadSumatoria?.compatibilidadCargaHorario || '', fontSize: 6.5 },
            //                         { text: compatibilidadSumatoria?.compatibilidadSalarial || '', fontSize: 6.5 },
            //                         {
            //                             text: formatCurrency(compatibilidadSumatoria?.sumatoriaTotal ?? 0),
            //                             fontSize: 6.5,
            //                             alignment: 'right'
            //                         }
            //                     ]
            //                 ]
            //             },
            //             margin: [0, MARGINS.contentVerticalOffset, 0, 0] as [number, number, number, number]
            //         },
            //         createTableFooterCanvasVIII(),
            //     ],
            //     margin: [0, 0, 0, 4] as [number, number, number, number]
            // },
            // ...safeMarkers.fin('TABLA_COMPATIBILIDAD'),

            // DECLARACIONES FINALES
            {
                text: 'Si acaso incurriere en incompatibilidad funcionaria comprobada, autorizo expresamente el descuento de lo percibido en demasía, incluido los aportes patronales. De igual manera con referencia a los ingresos percibidos con recursos públicos, rentas del Sistema de Reparto o pago de compensación de Cotizaciones mensual, declaro lo siguiente:',
                style: 'text',
                margin: [0, 30, 0, 5] as [number, number, number, number]
            },
            {
                text: '¿Son iguales o superiores al del Presidente del Estado Plurinacional de Bolivia? SI [   ]    NO [   ]',
                style: 'text',
                alignment: 'center',
                margin: [0, 0, 0, 5] as [number, number, number, number]
            },
            {
                text: 'Por la descripción que antecede expreso juramento formal sobre la información otorgada, por lo que no me hallo comprendido en incompatibilidad de trabajo con otra institución PUBLICA O PRIVADA. en colisión de horarios u otro obstáculo que impida el eficiente desarrollo de mis actividades, tanto como: Docencia, investigación o Coordinación en la Dirección de Posgrado de la UPEA',
                style: 'text',
                margin: [0, 0, 0, 7] as [number, number, number, number]
            },
            {
                text: 'Declaro que la información proporcionada es fidedigna, pudiendo el Area de Recursos Humanos verificar la misma en cualquier momento en caso de modificación de información con respecto a la remuneración máxima permitida y si el caso amerita, me comprometo a realizar la actualización de los datos por escrito ante a Dirección de Posgrado y la Dirección de Recursos Humanos en 48 horas de producido el cambio.',
                style: 'text',
                margin: [0, 0, 0, 75] as [number, number, number, number]
            },

            // FIRMA
            {
                text: `EL ALTO, ${DateFormatter.getDDMMMMYYYY(new Date())}`,
                style: 'text',
                alignment: 'right',
                italics: true,
                margin: [0, 0, 0, 50] as [number, number, number, number]
            },
            {
                layout: signatureLayout,
                table: {
                    widths: [100, '*'],
                    body: [
                        [
                            { text: 'Firma', italics: true, fontSize: 8, alignment: 'left' },
                            { text: ': ......................................................................................................', italics: true, fontSize: 8 }
                        ],
                        [
                            { text: 'Nombre(s) y Apellidos', italics: true, fontSize: 8, alignment: 'left' },
                            { text: `: ${buildFullName(datosPersonales)}`, italics: true, fontSize: 8 }
                        ],
                        [
                            { text: 'No. de Cédula de Identidad', italics: true, fontSize: 8, alignment: 'left' },
                            { text: `: ${datosPersonales.documentoIdentidad.numero} ${datosPersonales.documentoIdentidad.expedido || ''}`, italics: true, fontSize: 8 }
                        ]
                    ]
                }
            }
        ],
    };
    return docDefinition;
};