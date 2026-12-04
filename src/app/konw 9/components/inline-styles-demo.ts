import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-inline-styles-demo',
  template: `
    <article
      [class.is-highlighted]="highlighted()"
      class="inline-demo-card flex flex-col gap-4 rounded-lg border border-divider bg-surface-muted p-3"
    >
      <h4 class="font-semibold text-foreground">Style w metadanych komponentu</h4>
      <p
        [style.border-color]="
          highlighted() ? 'var(--color-primary-strong)' : 'var(--color-divider)'
        "
        class="inline-demo-marker border-s-4 ps-3 text-sm text-foreground-muted"
      >
        Klasa opisuje wariant, a wiązanie stylu zmienia kolor akcentu.
      </p>
      <label for="inline-width" class="block text-sm font-medium text-foreground">
        Szerokość paska: {{ barWidth() }} px
      </label>
      <input
        #widthInput
        id="inline-width"
        type="range"
        min="40"
        max="200"
        step="20"
        [value]="barWidth()"
        (input)="barWidth.set(widthInput.valueAsNumber)"
        class="block w-full accent-primary-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      />
      <div aria-hidden="true" class="h-3 w-full max-w-52 overflow-hidden rounded-full bg-divider">
        <div [style.width.px]="barWidth()" class="inline-demo-width h-full rounded-full"></div>
      </div>
      <p class="text-xs text-foreground-muted">
        Sufiks <code>.px</code> dodaje jednostkę do wartości liczbowej. Analogicznie możesz użyć
        <code>[style.width.%]</code> dla procentów.
      </p>
      <button
        type="button"
        [attr.aria-pressed]="highlighted()"
        (click)="highlighted.set(!highlighted())"
        class="button rounded-lg border px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        {{ highlighted() ? 'Wyłącz wyróżnienie' : 'Wyróżnij przykład' }}
      </button>
    </article>
  `,
  styles: `
    :host {
      display: block;
    }

    .inline-demo-card {
      transition: background-color 150ms ease;
    }

    .inline-demo-card.is-highlighted {
      background: var(--color-primary-soft);
    }

    .inline-demo-marker {
      border-inline-start-color: var(--color-divider);
    }

    .inline-demo-width {
      background: var(--color-primary-strong);
    }

    @media (prefers-reduced-motion: reduce) {
      .inline-demo-card {
        transition: none;
      }
    }
  `,
})
export class InlineStylesDemo {
  protected readonly highlighted = signal(false);
  protected readonly barWidth = signal(120);
}
