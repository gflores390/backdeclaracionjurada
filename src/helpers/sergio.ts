export interface SeccionHeaderOption {
    widthMargin?: number;
    height?: number;
    radius?: number;
    fillColor?: string;
    textColor?: string;
    fontSize?: number;
    textOffsetY?: number;
}

export function seccionCabezeraAzulPDFMake(
    title: string,
    opts: SeccionHeaderOption = {}
) {
    const {
        widthMargin = 80,
        height = 16,
        radius = 6,
        fillColor = "#567dc0",
        textColor = "white",
        fontSize = 9,
        textOffsetY = 5,
    } = opts;

    return {
        stack: [
            {
                // Caja azul con esquinas redondeadas
                canvas: [
                    {
                        type: "rect",
                        x: widthMargin / 2,
                        y: 0,
                        w: 595 - widthMargin, // ancho de página A4 ≈ 595
                        h: height,
                        r: [radius, radius, 0, 0], // solo esquinas superiores
                        color: fillColor,
                    },
                ],
            },
            {
                // Texto centrado encima de la caja
                text: title,
                fontSize: fontSize,
                color: textColor,
                bold: true,
                margin: [0, -height + textOffsetY, 0, 0], // ajustar posición vertical sobre la caja
                alignment: "center",
            },
        ],
        margin: [0, 0, 0, 5], // margen inferior opcional
    };
}


export interface TableHeaderBlueOption {
    fontSize?: number;
    fillColor?: string;
    textColor?: string;
    bold?: boolean;
    marginY?: number;
}

// Helper para fila de cabecera azul en tablas
export function tableHeaderBlue(cells: string[], opts: TableHeaderBlueOption = {}) {
    const {
        fontSize = 9,
        fillColor = "#567dc0",
        textColor = "white",
        bold = true,
        marginY = 4,
    } = opts;

    return cells.map(text => ({
        text,
        fontSize,
        fillColor,
        color: textColor,
        bold,
        alignment: 'center',
        margin: [0, marginY, 0, marginY],
    }));
}
