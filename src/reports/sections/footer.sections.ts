import { Content, ContextPageSize } from "pdfmake/interfaces";
import { DateFormatter } from "src/helpers/date-formatter";

export const footerSection = (
    currentPage: number, 
    pageCount: number, 
    pageSize: ContextPageSize, 
    user: string
): Content => {
    return {
        columns: [
            {
                stack: [
                    // Líneas decorativas superiores
                    {
                        canvas: [
                            // Línea principal
                            {
                                type: 'line',
                                x1: 0,
                                y1: 5,
                                x2: 552,
                                y2: 5,
                                lineWidth: 1,
                                lineColor: '#6B7280'
                            },
                            // Línea secundaria
                            {
                                type: 'line',
                                x1: 0,
                                y1: 7,
                                x2: 552,
                                y2: 7,
                                lineWidth: 0.5,
                                lineColor: '#6B7280'
                            }
                        ]
                    },
                    // Información del footer
                    {
                        columns: [
                            {
                                text: 'Posgrado',
                                alignment: 'left',
                                margin: [0, 5, 0, 0]
                            },
                            {
                                text: `${DateFormatter.getFullDateWithTime(new Date())} @PSG`,
                                alignment: 'center',
                                margin: [0, 5, 0, 0]
                            },
                            {
                                text: `Pag: ${currentPage}/${pageCount}`,
                                alignment: 'right',
                                margin: [0, 5, 0, 0]
                            }
                        ],
                        fontSize: 6
                    }
                ],
                margin: [30, 0]
            }
        ]
    };
};