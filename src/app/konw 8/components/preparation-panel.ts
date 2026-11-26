import { Component, input } from '@angular/core';

@Component({
  selector: 'app-konw-8-preparation-panel',
  template: `
    <div class="rounded-lg bg-surface-muted p-3 text-sm text-foreground">
      <p class="font-semibold">{{ workshop() }}</p>
      <p class="mt-1">Przed warsztatem zainstaluj Node.js i przygotuj repozytorium zajęć.</p>
    </div>
  `,
})
export class PreparationPanel {
  readonly workshop = input.required<string>();
}
