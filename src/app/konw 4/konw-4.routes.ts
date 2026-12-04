import { Routes } from '@angular/router';
import { authenticatedGuard } from './guards/authenticated.guard';

export const konw4TopicRoutes = [
  {
    path: 'wprowadzenie',
    title: 'Routing w Angularze',
    loadComponent: () =>
      import('./components/routing-overview-demo').then(
        (module) => module.RoutingOverviewDemo,
      ),
  },
  {
    path: 'parametry',
    title: 'Parametry tras',
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./components/route-parameters-demo').then(
            (module) => module.RouteParametersDemo,
          ),
      },
      {
        path: ':itemId',
        loadComponent: () =>
          import('./components/route-parameters-demo').then(
            (module) => module.RouteParametersDemo,
          ),
      },
    ],
  },
  {
    path: 'guards',
    title: 'Guards',
    loadComponent: () =>
      import('./components/route-guards-demo').then((module) => module.RouteGuardsDemo),
    children: [
      {
        path: 'strefa-prywatna',
        canActivate: [authenticatedGuard],
        loadComponent: () =>
          import('./components/private-area-demo').then((module) => module.PrivateAreaDemo),
      },
    ],
  },
  {
    path: 'cwiczenia',
    title: 'Ćwiczenia',
    loadComponent: () =>
      import('./components/konw-4-exercises').then((module) => module.Konw4Exercises),
  },
] satisfies Routes;

export const konw4Routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: konw4TopicRoutes[0].path,
  },
  ...konw4TopicRoutes,
];
