import { Routes } from '@angular/router';

export const konw2TopicRoutes = [
  {
    path: 'signal',
    title: 'signal',
    loadComponent: () =>
      import('./components/signal-basics-demo').then((module) => module.SignalBasicsDemo),
  },
  {
    path: 'computed',
    title: 'computed',
    loadComponent: () => import('./components/computed-demo').then((module) => module.ComputedDemo),
  },
  {
    path: 'effect',
    title: 'effect',
    loadComponent: () => import('./components/effect-demo').then((module) => module.EffectDemo),
  },
  {
    path: 'konteksty-reaktywne',
    title: 'Konteksty reaktywne',
    loadComponent: () =>
      import('./components/reactive-context-demo').then((module) => module.ReactiveContextDemo),
  },
  {
    path: 'cwiczenia',
    title: 'Ćwiczenia',
    loadComponent: () =>
      import('./components/konw-2-exercises').then((module) => module.Konw2Exercises),
  },
] satisfies Routes;

export const konw2Routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: konw2TopicRoutes[0].path,
  },
  ...konw2TopicRoutes,
];
