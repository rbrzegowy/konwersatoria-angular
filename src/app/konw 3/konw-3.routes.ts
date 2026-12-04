import { Routes } from '@angular/router';

export const konw3TopicRoutes = [
  {
    path: 'wprowadzenie',
    title: 'Jak komunikują się komponenty?',
    loadComponent: () =>
      import('./components/communication-overview-demo').then(
        (module) => module.CommunicationOverviewDemo,
      ),
  },
  {
    path: 'input-output-klasyczne',
    title: '@Input/@Output',
    loadComponent: () =>
      import('./components/legacy-input-output-demo').then(
        (module) => module.LegacyInputOutputDemo,
      ),
  },
  {
    path: 'input-output-sygnaly',
    title: 'input()/output()',
    loadComponent: () =>
      import('./components/signal-input-output-demo').then(
        (module) => module.SignalInputOutputDemo,
      ),
  },
  {
    path: 'serwis-sygnaly',
    title: 'Serwis i signals',
    loadComponent: () =>
      import('./components/signal-service-demo').then((module) => module.SignalServiceDemo),
  },
  {
    path: 'serwis-strumienie',
    title: 'Serwis i strumienie',
    loadComponent: () =>
      import('./components/stream-service-demo').then((module) => module.StreamServiceDemo),
  },
  {
    path: 'cwiczenia',
    title: 'Ćwiczenia',
    loadComponent: () =>
      import('./components/konw-3-exercises').then((module) => module.Konw3Exercises),
  },
] satisfies Routes;

export const konw3Routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: konw3TopicRoutes[0].path,
  },
  ...konw3TopicRoutes,
];
