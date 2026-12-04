import { Component, computed, effect, signal, untracked } from '@angular/core';

@Component({
  selector: 'app-reactive-context-demo',
  templateUrl: './reactive-context-demo.html',
})
export class ReactiveContextDemo {
  protected readonly trigger = signal(0);
  protected readonly incidentalValue = signal(0);
  protected readonly showDetails = signal(false);
  protected readonly detailCount = signal(0);
  protected readonly conditionalDetails = computed(() =>
    this.showDetails() ? `Wartość szczegółu: ${this.detailCount()}` : 'Szczegóły są ukryte.',
  );

  constructor() {
    effect(() => {
      const currentTrigger = this.trigger();
      const incidental = untracked(this.incidentalValue);
      console.info(`[effect] trigger=${currentTrigger}, incidental=${incidental}`);
    });
  }

  protected updateTrigger(): void {
    this.trigger.update((value) => value + 1);
  }

  protected updateIncidentalValue(): void {
    this.incidentalValue.update((value) => value + 1);
  }

  protected toggleDetails(): void {
    this.showDetails.update((isVisible) => !isVisible);
  }

  protected updateDetailCount(): void {
    this.detailCount.update((value) => value + 1);
  }
}
