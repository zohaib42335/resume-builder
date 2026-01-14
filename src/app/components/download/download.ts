import { Component } from '@angular/core';
import { PdfGeneratorService } from '../../services/pdf-generator';

@Component({
  selector: 'app-download',
  imports: [],
  templateUrl: './download.html',
  styleUrl: './download.css',
})
export class Download {
  constructor(private pdfGeneratorService: PdfGeneratorService) {}

  generateResume(): void {
    this.pdfGeneratorService.generateResume();
  }

}
