import { Component, signal } from '@angular/core';
import { Notes } from './notes/notes';

@Component({
  imports: [Notes],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('my-note-ui');
}
