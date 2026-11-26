import {
  NgComponentOutlet,
  NgOptimizedImage,
  NgPlural,
  NgPluralCase,
  NgTemplateOutlet,
} from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { PreparationPanel } from './preparation-panel';

@Component({
  selector: 'app-konw-8-built-in-directives',
  imports: [
    RouterLink,
    NgOptimizedImage,
    FormField,
    NgTemplateOutlet,
    NgComponentOutlet,
    NgPlural,
    NgPluralCase,
  ],
  templateUrl: './built-in-directives-demo.html',
})
export class BuiltInDirectivesDemo {
  protected readonly registrationModel = signal({ email: '' });
  protected readonly registrationForm = form(this.registrationModel, (path) => {
    required(path.email, { message: 'Podaj adres e-mail.' });
    email(path.email, { message: 'Wpisz adres w formacie nazwa@domena.pl.' });
  });

  protected readonly workshops = [
    { id: 'signals', title: 'Sygnały w praktyce', room: 'Sala 214' },
    { id: 'routing', title: 'Routing w Angularze', room: 'Sala 312' },
  ];

  protected readonly showPreparation = signal(false);
  protected readonly preparationPanel = PreparationPanel;
  protected readonly preparationInputs = { workshop: 'Sygnały w praktyce' };

  protected readonly capacity = 8;
  protected readonly availablePlaces = signal(3);
  protected readonly availability = computed(() => (this.availablePlaces() / this.capacity) * 100);
}
