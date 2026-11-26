import { booleanAttribute, computed, Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(pointerenter)': 'hovered.set(true)',
    '(pointerleave)': 'hovered.set(false)',
    '(focus)': 'focused.set(true)',
    '(blur)': 'focused.set(false)',
    '[class.bg-amber-50]': 'highlighted()',
    '[class.ring-2]': 'highlighted()',
    '[class.ring-amber-400]': 'highlighted()',
  },
})
export class HighlightDirective {
  readonly appHighlight = input(true, { transform: booleanAttribute });

  protected readonly hovered = signal(false);
  protected readonly focused = signal(false);
  protected readonly highlighted = computed(
    () => this.appHighlight() && (this.hovered() || this.focused()),
  );
}
