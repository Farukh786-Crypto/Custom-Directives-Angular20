import { Component, signal } from '@angular/core';
import { NumberOnly } from './directives/number-only';

@Component({
  selector: 'app-root',
  imports: [NumberOnly],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('custom-directive-example');
}
