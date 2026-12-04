import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-legacy-counter-child',
  templateUrl: './legacy-counter-child.html',
})
export class LegacyCounterChild {
  @Input({ required: true }) count!: number;
  @Output() readonly increment = new EventEmitter<void>();
}
