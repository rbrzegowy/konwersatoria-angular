import { Routes } from '@angular/router';

export const konw7TopicRoutes = [
  {
    path: 'podstawy',
    title: 'Podstawy HTTP',
    loadComponent: () =>
      import('./components/http-overview-demo').then((module) => module.HttpOverviewDemo),
  },
  {
    path: 'get',
    title: 'GET, typy i parametry',
    loadComponent: () => import('./components/http-get-demo').then((module) => module.HttpGetDemo),
  },
  {
    path: 'post',
    title: 'POST',
    loadComponent: () =>
      import('./components/http-post-demo').then((module) => module.HttpPostDemo),
  },
  {
    path: 'http-resource',
    title: 'httpResource',
    loadComponent: () =>
      import('./components/http-resource-demo').then((module) => module.HttpResourceDemo),
  },
  {
    path: 'bledy',
    title: 'Błędy i propagacja',
    loadComponent: () =>
      import('./components/http-errors-demo').then((module) => module.HttpErrorsDemo),
  },
  {
    path: 'interceptory',
    title: 'Interceptory',
    loadComponent: () =>
      import('./components/http-interceptors-demo').then((module) => module.HttpInterceptorsDemo),
  },
  {
    path: 'cwiczenia',
    title: 'Ćwiczenia',
    loadComponent: () =>
      import('./components/konw-7-exercises').then((module) => module.Konw7Exercises),
  },
] satisfies Routes;

export const konw7Routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: konw7TopicRoutes[0].path,
  },
  ...konw7TopicRoutes,
];
