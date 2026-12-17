import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'ngx-codemirror playground',
    loadComponent: () => import('./examples/playground').then((m) => m.Playground),
  },
  { path: '**', redirectTo: '' },
];
