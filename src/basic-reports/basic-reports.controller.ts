import { Controller, Get, Param, Res } from '@nestjs/common';
import { BasicReportsService } from './basic-reports.service';
import type { Response } from 'express';

@Controller('basic-reports')
export class BasicReportsController {
  constructor(private readonly basicReportsService: BasicReportsService) { }

  @Get('declaracion-jurada/:id')
  async declaracionJuradaById(@Res() response: Response, @Param('id') id: string) {
    const pdfDoc = await this.basicReportsService.declaracionJuradaById(id);

    response.setHeader('Content-Type', 'application/pdf');
    pdfDoc.info.Title = 'Declaración Jurada';
    pdfDoc.pipe(response);
    pdfDoc.end();
  }
}
