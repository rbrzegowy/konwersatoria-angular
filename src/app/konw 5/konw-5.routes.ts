import { Routes } from '@angular/router';

export const konw5TopicRoutes = [
  {
    path: 'signal-forms',
    title: 'Signal Forms',
    loadComponent: () =>
      import('./components/signal-forms-demo').then((module) => module.SignalFormsDemo),
  },
  {
    path: 'reactive-forms',
    title: 'Reactive Forms',
    loadComponent: () =>
      import('./components/reactive-forms-demo').then((module) => module.ReactiveFormsDemo),
  },
  {
    path: 'template-driven',
    title: 'Template-driven',
    loadComponent: () =>
      import('./components/template-driven-demo').then((module) => module.TemplateDrivenDemo),
  },
  {
    path: 'porownanie',
    title: 'Porównanie',
    loadComponent: () =>
      import('./components/forms-comparison-demo').then((module) => module.FormsComparisonDemo),
  },
  {
    path: 'cwiczenia',
    title: 'Ćwiczenia',
    loadComponent: () =>
      import('./components/konw-5-exercises').then((module) => module.Konw5Exercises),
  },
] satisfies Routes;

export const konw5Routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: konw5TopicRoutes[0].path,
  },
  ...konw5TopicRoutes,
];
