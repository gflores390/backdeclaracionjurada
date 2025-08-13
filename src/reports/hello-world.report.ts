import type { TDocumentDefinitions } from "pdfmake/interfaces";


interface ReportOptions {
    name: string;
}

export const getHelloWorldReport = (options: ReportOptions): TDocumentDefinitions => {
    const docDefinition: TDocumentDefinitions = {
        content: [
            { text: `Hello ${options.name}`, style: 'header' },
        ],
    };

    return docDefinition;
};