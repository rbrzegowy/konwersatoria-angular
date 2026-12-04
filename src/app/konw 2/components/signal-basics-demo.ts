import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-signal-basics-demo',
  templateUrl: './signal-basics-demo.html',
})
export class SignalBasicsDemo {
  protected readonly count = signal(0);
  protected readonly countView = this.count.asReadonly();

  protected increment(): void {
    this.count.update((value) => value + 1);
  }

  protected decrement(): void {
    this.count.update((value) => value - 1);
  }

  protected reset(): void {
    this.count.set(0);
  }
}
