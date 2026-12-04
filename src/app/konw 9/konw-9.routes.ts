import { Routes } from '@angular/router';

export const konw9TopicRoutes = [
  {
    path: 'podstawy-css',
    title: 'Podstawy CSS',
    loadComponent: () =>
      import('./components/css-foundations-demo').then((module) => module.CssFoundationsDemo),
  },
  {
    path: 'style-angulara',
    title: 'Style w Angularze',
    loadComponent: () =>
      import('./components/angular-styles-demo').then((module) => module.AngularStylesDemo),
  },
  {
    path: 'tailwind-i-tokeny',
    title: 'Tailwind i tokeny',
    loadComponent: () =>
      import('./components/tailwind-theme-demo').then((module) => module.TailwindThemeDemo),
  },
  {
    path: 'responsywnosc-i-dostepnosc',
    title: 'Responsywność i dostępność',
    loadComponent: () =>
      import('./components/responsive-accessibility-demo').then(
        (module) => module.ResponsiveAccessibilityDemo,
      ),
  },
  {
    path: 'narzedzia',
    title: 'Narzędzia zewnętrzne',
    loadComponent: () =>
      import('./components/external-tools-demo').then((module) => module.ExternalToolsDemo),
  },
  {
    path: 'cwiczenia',
    title: 'Ćwiczenia',
    loadComponent: () =>
      import('./components/konw-9-exercises').then((module) => module.Konw9Exercises),
  },
] satisfies Routes;

export const konw9Routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: konw9TopicRoutes[0].path,
  },
  ...konw9TopicRoutes,
];
