import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  template: `
    <div class="flex min-h-screen bg-white text-slate-900">
      <aside class="w-64 shrink-0 border-r border-slate-200 p-4">
        <p class="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          ngx-codemirror · Features
        </p>
        <nav class="space-y-1">
          <a
            routerLink="/signal-forms-field"
            routerLinkActive="bg-slate-200 font-medium"
            class="block rounded px-3 py-1.5 text-sm hover:bg-slate-100"
            >Signal forms field</a
          >
          <a
            routerLink="/own-search-panel"
            routerLinkActive="bg-slate-200 font-medium"
            class="block rounded px-3 py-1.5 text-sm hover:bg-slate-100"
            >Own search panel with replace</a
          >
          <a
            routerLink="/lint-message-template"
            routerLinkActive="bg-slate-200 font-medium"
            class="block rounded px-3 py-1.5 text-sm hover:bg-slate-100"
            >Lint message template</a
          >
          <a
            routerLink="/completion-info-box"
            routerLinkActive="bg-slate-200 font-medium"
            class="block rounded px-3 py-1.5 text-sm hover:bg-slate-100"
            >Completion info box</a
          >
          <a
            routerLink="/completion-row-content"
            routerLinkActive="bg-slate-200 font-medium"
            class="block rounded px-3 py-1.5 text-sm hover:bg-slate-100"
            >Completion row content</a
          >
          <a
            routerLink="/fold-placeholder"
            routerLinkActive="bg-slate-200 font-medium"
            class="block rounded px-3 py-1.5 text-sm hover:bg-slate-100"
            >Fold placeholder</a
          >
          <a
            routerLink="/runtime-language-switch"
            routerLinkActive="bg-slate-200 font-medium"
            class="block rounded px-3 py-1.5 text-sm hover:bg-slate-100"
            >Runtime language switch</a
          >
          <a
            routerLink="/unified-diff-chunk-controls"
            routerLinkActive="bg-slate-200 font-medium"
            class="block rounded px-3 py-1.5 text-sm hover:bg-slate-100"
            >Unified diff with own chunk controls</a
          >
          <a
            routerLink="/split-diff-revert-controls"
            routerLinkActive="bg-slate-200 font-medium"
            class="block rounded px-3 py-1.5 text-sm hover:bg-slate-100"
            >Split diff with revert controls</a
          >
        </nav>
      </aside>
      <main class="flex-1 p-6">
        <router-outlet />
      </main>
    </div>
  `,
})
export class App {}
