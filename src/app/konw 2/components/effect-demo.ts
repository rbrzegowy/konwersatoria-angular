import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-effect-demo',
  templateUrl: './effect-demo.html',
})
export class EffectDemo {
  protected readonly selectedTheme = signal<'jasny' | 'ciemny'>('jasny');

  constructor() {
    effect(() => {
      console.info(`[effect] Wybrany motyw: ${this.selectedTheme()}`);
    });
  }

  protected toggleTheme(): void {
    this.selectedTheme.update((theme) => (theme === 'jasny' ? 'ciemny' : 'jasny'));
  }
}
