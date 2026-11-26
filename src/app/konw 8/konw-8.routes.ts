import { Routes } from '@angular/router';

export const konw8TopicRoutes = [
  {
    path: 'wbudowane-dyrektywy',
    title: 'Wbudowane dyrektywy',
    loadComponent: () =>
      import('./components/built-in-directives-demo').then(
        (module) => module.BuiltInDirectivesDemo,
      ),
  },
  {
    path: 'wlasne-dyrektywy',
    title: 'Własne dyrektywy',
    loadComponent: () =>
      import('./components/custom-directives-demo').then((module) => module.CustomDirectivesDemo),
  },
  {
    path: 'wbudowane-pipes',
    title: 'Wbudowane pipe’y',
    loadComponent: () =>
      import('./components/built-in-pipes-demo').then((module) => module.BuiltInPipesDemo),
  },
  {
    path: 'wlasne-pipes',
    title: 'Własne pipe’y',
    loadComponent: () =>
      import('./components/custom-pipes-demo').then((module) => module.CustomPipesDemo),
  },
  {
    path: 'cwiczenia',
    title: 'Ćwiczenia',
    loadComponent: () =>
      import('./components/konw-8-exercises').then((module) => module.Konw8Exercises),
  },
] satisfies Routes;

export const konw8Routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    // Otwiera właściwy temat również z dotychczasowych linków z fragmentem URL.
    redirectTo: ({ fragment }) =>
      konw8TopicRoutes.find((route) => route.path === fragment)?.path ?? konw8TopicRoutes[0].path,
  },
  ...konw8TopicRoutes,
];
