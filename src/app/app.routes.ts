import { Routes } from '@angular/router';

export const seminarRoutes = [
  {
    path: 'konw-1',
    title: 'Konw 1',
    loadComponent: () => import('./konw 1/components/konw-1').then((module) => module.Konw1),
    loadChildren: () =>
      import('./konw 1/konw-1.routes').then((module) => module.konw1Routes),
  },
  {
    path: 'konw-2',
    title: 'Konw 2',
    loadComponent: () => import('./konw 2/components/konw-2').then((module) => module.Konw2),
    loadChildren: () =>
      import('./konw 2/konw-2.routes').then((module) => module.konw2Routes),
  },
  {
    path: 'konw-3',
    title: 'Konw 3',
    loadComponent: () => import('./konw 3/components/konw-3').then((module) => module.Konw3),
    loadChildren: () =>
      import('./konw 3/konw-3.routes').then((module) => module.konw3Routes),
  },
  {
    path: 'konw-4',
    title: 'Konw 4',
    loadComponent: () => import('./konw 4/components/konw-4').then((module) => module.Konw4),
    loadChildren: () =>
      import('./konw 4/konw-4.routes').then((module) => module.konw4Routes),
  },
  {
    path: 'konw-5',
    title: 'Konw 5',
    loadComponent: () => import('./konw 5/components/konw-5').then((module) => module.Konw5),
    loadChildren: () =>
      import('./konw 5/konw-5.routes').then((module) => module.konw5Routes),
  },
  {
    path: 'konw-6',
    title: 'Konw 6',
    loadComponent: () => import('./konw 6/components/konw-6').then((module) => module.Konw6),
  },
  {
    path: 'konw-7',
    title: 'Konw 7',
    loadComponent: () => import('./konw 7/components/konw-7').then((module) => module.Konw7),
    loadChildren: () =>
      import('./konw 7/konw-7.routes').then((module) => module.konw7Routes),
  },
  {
    path: 'konw-8',
    title: 'Konw 8',
    loadComponent: () => import('./konw 8/components/konw-8').then((module) => module.Konw8),
    loadChildren: () => import('./konw 8/konw-8.routes').then((module) => module.konw8Routes),
  },
  {
    path: 'konw-9',
    title: 'Konw 9',
    loadComponent: () => import('./konw 9/components/konw-9').then((module) => module.Konw9),
    loadChildren: () => import('./konw 9/konw-9.routes').then((module) => module.konw9Routes),
  },
  {
    path: 'konw-10',
    title: 'Konw 10 - test',
    loadComponent: () => import('./konw 10/components/konw-10').then((module) => module.Konw10),
  },
] satisfies Routes;

export const routes: Routes = [
  { path: '', redirectTo: seminarRoutes[0].path, pathMatch: 'full' },
  ...seminarRoutes,
];
