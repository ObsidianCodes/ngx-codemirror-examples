import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'hover-word' },
  {
    path: 'hover-word',
    title: 'Hover: word under the pointer',
    loadComponent: () => import('./examples/hover-word').then((m) => m.HoverWord),
  },
  {
    path: 'hover-own-source',
    title: 'Hover: own source',
    loadComponent: () => import('./examples/hover-own-source').then((m) => m.HoverOwnSource),
  },
  {
    path: 'hover-typed-directive',
    title: 'Hover: typed directive',
    loadComponent: () =>
      import('./examples/hover-typed-directive').then((m) => m.HoverTypedDirective),
  },
  { path: '**', redirectTo: 'hover-word' },
];
