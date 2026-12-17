import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'basic-editor' },
  {
    path: 'basic-editor',
    title: 'Basic editor',
    loadComponent: () => import('./examples/basic-editor').then((m) => m.BasicEditor),
  },
  {
    path: 'theme-switch',
    title: 'Light / dark theme switch',
    loadComponent: () => import('./examples/theme-switch').then((m) => m.ThemeSwitch),
  },
  {
    path: 'editor-handle',
    title: 'Editor handle: undo, format, wrap',
    loadComponent: () => import('./examples/editor-handle').then((m) => m.EditorHandle),
  },
  {
    path: 'status-panel',
    title: 'Status panel',
    loadComponent: () => import('./examples/status-panel').then((m) => m.StatusPanel),
  },
  {
    path: 'placeholder',
    title: 'Placeholder',
    loadComponent: () => import('./examples/placeholder').then((m) => m.Placeholder),
  },
  { path: '**', redirectTo: 'basic-editor' },
];
