import { Component, signal } from '@angular/core';
import { SignalCounterChild } from './signal-counter-child';

@Component({
  selector: 'app-signal-input-output-demo',
  imports: [SignalCounterChild],
  templateUrl: './signal-input-output-demo.html',
})
export class SignalInputOutputDemo {
  protected readonly count = signal(0);

  protected increment(): void {
    this.count.update((value) => value + 1);
  }
}
