import { Routes } from '@angular/router';

export const konw1TopicRoutes = [
  {
    path: 'wprowadzenie',
    title: 'Angular w pigułce',
    loadComponent: () =>
      import('./components/angular-introduction-demo').then(
        (module) => module.AngularIntroductionDemo,
      ),
  },
  {
    path: 'ng-cli',
    title: 'Narzędzie ng',
    loadComponent: () => import('./components/ng-cli-demo').then((module) => module.NgCliDemo),
  },
  {
    path: 'uruchamianie-i-build',
    title: 'Uruchamianie i build',
    loadComponent: () =>
      import('./components/serve-build-demo').then((module) => module.ServeBuildDemo),
  },
  {
    path: 'ng-generate',
    title: 'ng generate',
    loadComponent: () =>
      import('./components/ng-generate-demo').then((module) => module.NgGenerateDemo),
  },
  {
    path: 'komponenty',
    title: 'Architektura komponentów',
    loadComponent: () =>
      import('./components/component-architecture-demo').then(
        (module) => module.ComponentArchitectureDemo,
      ),
  },
  {
    path: 'cwiczenia',
    title: 'Ćwiczenia',
    loadComponent: () =>
      import('./components/konw-1-exercises').then((module) => module.Konw1Exercises),
  },
] satisfies Routes;

export const konw1Routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: konw1TopicRoutes[0].path,
  },
  ...konw1TopicRoutes,
];
