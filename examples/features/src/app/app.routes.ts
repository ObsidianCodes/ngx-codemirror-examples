import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'signal-forms-field' },
  {
    path: 'signal-forms-field',
    title: 'Signal forms field',
    loadComponent: () => import('./examples/signal-forms-field').then((m) => m.SignalFormsField),
  },
  {
    path: 'own-search-panel',
    title: 'Own search panel with replace',
    loadComponent: () => import('./examples/own-search-panel').then((m) => m.OwnSearchPanel),
  },
  {
    path: 'lint-message-template',
    title: 'Lint message template',
    loadComponent: () =>
      import('./examples/lint-message-template').then((m) => m.LintMessageTemplate),
  },
  {
    path: 'completion-info-box',
    title: 'Completion info box',
    loadComponent: () => import('./examples/completion-info-box').then((m) => m.CompletionInfoBox),
  },
  {
    path: 'completion-row-content',
    title: 'Completion row content',
    loadComponent: () =>
      import('./examples/completion-row-content').then((m) => m.CompletionRowContent),
  },
  {
    path: 'fold-placeholder',
    title: 'Fold placeholder',
    loadComponent: () => import('./examples/fold-placeholder').then((m) => m.FoldPlaceholder),
  },
  {
    path: 'runtime-language-switch',
    title: 'Runtime language switch',
    loadComponent: () =>
      import('./examples/runtime-language-switch').then((m) => m.RuntimeLanguageSwitch),
  },
  {
    path: 'unified-diff-chunk-controls',
    title: 'Unified diff with own chunk controls',
    loadComponent: () =>
      import('./examples/unified-diff-chunk-controls').then((m) => m.UnifiedDiffChunkControls),
  },
  {
    path: 'split-diff-revert-controls',
    title: 'Split diff with revert controls',
    loadComponent: () =>
      import('./examples/split-diff-revert-controls').then((m) => m.SplitDiffRevertControls),
  },
  { path: '**', redirectTo: 'signal-forms-field' },
];
