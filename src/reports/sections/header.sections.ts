import { Content } from "pdfmake/interfaces";
import { DateFormatter } from "src/helpers/date-formatter";

const logo: Content = {
    image: 'assests/logo_upea.png',
    width: 100,
    height: 100,
    alignment: 'center',
    margin: [0, 0, 0, 20],
}

interface HeaderOptions {
    title?: string;
    subtitle?: string;
    showLogo?: boolean;
    showDate?: boolean;
}

export const headerSection = (options: HeaderOptions): Content => {
    const { title, subtitle, showLogo = true, showDate = true } = options;
    const headerLogo: Content = showLogo ? logo : '';
    const headerDate: Content = showDate ? {
        text: DateFormatter.getDDMMMMYYYY(new Date()),
        alignment: 'right',
        margin: [20, 20, 20, 20]
    } : '';

    const headerTitle: Content = title
        ? {
            text: title, style: {
                bold: true,
            },
        } : '';


    const linea = {
        canvas: [
            {
                type: "line" as "line",
                x1: 50, y1: 105,
                x2: 570, y2: 105,
                lineWidth: 1,
                lineColor: '#000000'
            },
        ],
    };
    return [{
        columns: [headerLogo, headerTitle, headerDate]
    },
        linea,
    ]
}