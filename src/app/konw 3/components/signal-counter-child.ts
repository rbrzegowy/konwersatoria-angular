import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-signal-counter-child',
  templateUrl: './signal-counter-child.html',
})
export class SignalCounterChild {
  readonly count = input.required<number>();
  readonly increment = output<void>();
}
