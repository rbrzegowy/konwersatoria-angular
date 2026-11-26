import { Routes } from '@angular/router';

export const seminarRoutes = [
  {
    path: 'konw-1',
    title: 'Konw 1',
    loadComponent: () => import('./konw 1/components/konw-1').then((module) => module.Konw1),
  },
  {
    path: 'konw-2',
    title: 'Konw 2',
    loadComponent: () => import('./konw 2/components/konw-2').then((module) => module.Konw2),
  },
  {
    path: 'konw-3',
    title: 'Konw 3',
    loadComponent: () => import('./konw 3/components/konw-3').then((module) => module.Konw3),
  },
  {
    path: 'konw-4',
    title: 'Konw 4',
    loadComponent: () => import('./konw 4/components/konw-4').then((module) => module.Konw4),
  },
  {
    path: 'konw-5',
    title: 'Konw 5',
    loadComponent: () => import('./konw 5/components/konw-5').then((module) => module.Konw5),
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
  },
  {
    path: 'konw-10',
    title: 'Konw 10',
    loadComponent: () => import('./konw 10/components/konw-10').then((module) => module.Konw10),
  },
] satisfies Routes;

export const routes: Routes = [
  { path: '', redirectTo: seminarRoutes[0].path, pathMatch: 'full' },
  ...seminarRoutes,
];
