import {
  computed,
  Directive,
  effect,
  inject,
  input,
  Signal,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';

interface AvailablePlacesContext {
  $implicit: Signal<number>;
}

@Directive({ selector: '[appWhenAvailable]' })
export class WhenAvailableDirective {
  readonly appWhenAvailable = input.required<number>();
  readonly appWhenAvailableElse = input<TemplateRef<AvailablePlacesContext>>();

  private readonly template = inject<TemplateRef<AvailablePlacesContext>>(TemplateRef);
  private readonly container = inject(ViewContainerRef);
  private readonly activeTemplate = computed(() =>
    this.appWhenAvailable() > 0 ? this.template : this.appWhenAvailableElse(),
  );

  constructor() {
    effect(() => {
      const template = this.activeTemplate();
      this.container.clear();

      if (template) {
        // Sygnał w kontekście aktualizuje liczbę miejsc w istniejącym widoku.
        this.container.createEmbeddedView(template, { $implicit: this.appWhenAvailable });
      }
    });
  }

  static ngTemplateContextGuard(
    _directive: WhenAvailableDirective,
    context: unknown,
  ): context is AvailablePlacesContext {
    return true;
  }
}
