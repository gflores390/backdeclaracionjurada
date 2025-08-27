import { Content, ContextPageSize } from "pdfmake/interfaces";
import { DateFormatter } from "src/helpers/date-formatter";

export const footerSection = (currentPage: number, pageCount: number, pageSize: ContextPageSize, user: string): Content => {
    return {
        columns: [
            {
                // Columna para el lado izquierdo
                stack: [
                    // {
                    //     text: `Usuario: ____ /  ${user}`,
                    //     alignment: 'left',
                    //     fontSize: 7,
                    // },
                    {
                        canvas: [
                            {
                                type: 'line',
                                x1: 0, y1: 5,
                                x2: 523, y2: 5,
                                lineWidth: 1,
                                lineColor: '#0083B8'
                            },
                            {
                                type: 'line',
                                x1: 0, y1: 7,
                                x2: 523, y2: 7,
                                lineWidth: 0.5,
                                lineColor: '#0083B8'
                            }
                        ],
                    },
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
                        fontSize: 6,
                    }
                ],
                margin: [50, 0]
            }
        ]
    };
};