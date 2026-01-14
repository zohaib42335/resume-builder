import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EditableResume } from "./components/editable-resume/editable-resume";
import { Resume } from "./components/resume/resume";
import { Download } from "./components/download/download";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EditableResume, Resume, Download],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('resume-builder');
}
