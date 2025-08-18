import { Injectable, NotFoundException } from '@nestjs/common';
import { PrinterService } from 'src/printer/printer.service';
import { getDeclaracionJuradaByIDReport } from 'src/reports';
import { DeclaracionJuradaService } from 'src/declaracion-jurada/declaracion-jurada.service';

@Injectable()
export class BasicReportsService {
  constructor(
    // @InjectModel(DeclaracionJurada.name) private declaracionModel: Model<DeclaracionJurada>,
    private readonly declaracionJuradaService: DeclaracionJuradaService,
    private readonly printerService: PrinterService
  ) { }


  async declaracionJuradaById(id: string) {
    const declaracion = await this.declaracionJuradaService.findOne(id);
    if (!declaracion) {
      throw new NotFoundException(`No existe una declaración jurada con el ID ${id}`);
    }
    const docDefinition = getDeclaracionJuradaByIDReport(declaracion);
    const pdfDoc = this.printerService.createdPdf(docDefinition);
    return pdfDoc;
  }
}
