import { Component } from '@angular/core';
import { PhotoService } from '../../services/photo';
import { ResumeDataService } from '../../services/resume-data';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-editable-resume',
  imports: [CommonModule,FormsModule],
  templateUrl: './editable-resume.html',
  styleUrl: './editable-resume.css',
})
export class EditableResume {
  photoUrl: string | ArrayBuffer | null = null;

  constructor(
    public resume: ResumeDataService,
    private photoService: PhotoService
  ) {}

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      this.photoUrl = reader.result;
      this.photoService.photoUrl = this.photoUrl;
    };
    reader.readAsDataURL(file);
  }

}
