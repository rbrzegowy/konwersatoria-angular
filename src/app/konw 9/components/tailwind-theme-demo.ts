import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-konw-9-tailwind-theme',
  templateUrl: './tailwind-theme-demo.html',
})
export class TailwindThemeDemo {
  protected readonly compact = signal(false);
}
