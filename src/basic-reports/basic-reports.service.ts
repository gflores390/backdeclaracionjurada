import { Injectable, NotFoundException } from '@nestjs/common';
import { PrinterService } from 'src/printer/printer.service';
import { getEmploymentLetterByIDReport, getEmploymentLetterReport, getHelloWorldReport } from 'src/reports';
import { DeclaracionJuradaService } from 'src/declaracion-jurada/declaracion-jurada.service';

@Injectable()
export class BasicReportsService {
  constructor(
    // @InjectModel(DeclaracionJurada.name) private declaracionModel: Model<DeclaracionJurada>,
    private readonly declaracionJuradaService: DeclaracionJuradaService,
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

  async employmentLetterById(id: string) {
    const declaracion = await this.declaracionJuradaService.findOnePersona(id);
    if (!declaracion) {
      throw new NotFoundException(`No existe una declaración jurada con el ID ${id}`);
    }
    const docDefinition = getEmploymentLetterByIDReport({
      documentoIdentidad: declaracion.datosPersonales.documentoIdentidad,
      nombres: declaracion.datosPersonales.nombres,
      paterno: declaracion.datosPersonales.paterno,
      materno: declaracion.datosPersonales.materno,
      apellidoCasada: declaracion.datosPersonales.apellidoCasada,
      fechaNacimiento: declaracion.datosPersonales.fechaNacimiento
        ? declaracion.datosPersonales.fechaNacimiento.toISOString().split('T')[0]
        : '',
      direccion: declaracion.datosPersonales.direccion,
      telefonoDomicilio: declaracion.datosPersonales.telefonoDomicilio,
      celular: declaracion.datosPersonales.celular,
      correoElectronico: declaracion.datosPersonales.correoElectronico,
    });
    const pdfDoc = this.printerService.createdPdf(docDefinition);
    return pdfDoc;
  }
}
