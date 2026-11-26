import { Component, signal } from '@angular/core';
import { HighlightDirective } from '../directives/highlight';
import { WhenAvailableDirective } from '../directives/when-available';

@Component({
  selector: 'app-konw-8-custom-directives',
  imports: [HighlightDirective, WhenAvailableDirective],
  templateUrl: './custom-directives-demo.html',
})
export class CustomDirectivesDemo {
  protected readonly highlightEnabled = signal(true);
  protected readonly availablePlaces = signal(3);
}
