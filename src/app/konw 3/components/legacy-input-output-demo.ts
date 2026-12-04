import { Component, signal } from '@angular/core';
import { LegacyCounterChild } from './legacy-counter-child';

@Component({
  selector: 'app-legacy-input-output-demo',
  imports: [LegacyCounterChild],
  templateUrl: './legacy-input-output-demo.html',
})
export class LegacyInputOutputDemo {
  protected readonly count = signal(0);

  protected increment(): void {
    this.count.update((value) => value + 1);
  }
}
