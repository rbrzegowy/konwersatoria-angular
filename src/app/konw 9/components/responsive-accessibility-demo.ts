import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-konw-9-responsive-accessibility',
  templateUrl: './responsive-accessibility-demo.html',
})
export class ResponsiveAccessibilityDemo {
  protected readonly soldOut = signal(false);
}
