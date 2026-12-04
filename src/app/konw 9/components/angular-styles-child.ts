import { Component } from '@angular/core';

@Component({
  selector: 'app-angular-styles-child',
  template: `
    <div class="child-panel">
      <p class="font-semibold text-foreground">Komponent potomny</p>
      <p class="mt-1 text-sm text-foreground-muted">
        Lokalny styl może użyć custom property, a <code>:host-context()</code> reaguje na klasę
        przodka komponentu.
      </p>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }

    .child-panel {
      border: 2px solid var(--child-panel-border, var(--color-divider));
      border-radius: 0.75rem;
      background: var(--color-surface-raised);
      padding: 1rem;
    }

    :host-context(.context-demo) .child-panel {
      border-inline-start: 4px solid var(--color-primary-strong);
      background: var(--color-primary-soft);
    }
  `,
})
export class AngularStylesChild {}
