import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-konw-9-css-foundations',
  templateUrl: './css-foundations-demo.html',
})
export class CssFoundationsDemo {
  protected readonly padding = signal(24);
}
