import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { DeclaracionJurada } from 'src/declaracion-jurada/schemas/declaracion-jurada.schema';
import { Model } from 'mongoose';
import { PrinterService } from 'src/printer/printer.service';
import { getEmploymentLetterReport, getHelloWorldReport } from 'src/reports';

@Injectable()
export class BasicReportsService {
  constructor(
    @InjectModel(DeclaracionJurada.name) private declaracionModel: Model<DeclaracionJurada>,
    private readonly printerService: PrinterService
  ) { }

  hello() {
    const docDefinition = getHelloWorldReport({ name: 'dennis saravia' });
    const pdfDoc = this.printerService.createdPdf(docDefinition);
    return pdfDoc;
  }

  employmentLetter() {
    const docDefinition = getEmploymentLetterReport();
    const pdfDoc = this.printerService.createdPdf(docDefinition);
    return pdfDoc;
  }
}
