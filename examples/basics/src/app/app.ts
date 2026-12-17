import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  template: `
    <div class="flex min-h-screen bg-white text-slate-900">
      <aside class="w-64 shrink-0 border-r border-slate-200 p-4">
        <p class="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          ngx-codemirror · Basics
        </p>
        <nav class="space-y-1">
          <a
            routerLink="/basic-editor"
            routerLinkActive="bg-slate-200 font-medium"
            class="block rounded px-3 py-1.5 text-sm hover:bg-slate-100"
            >Basic editor</a
          >
          <a
            routerLink="/theme-switch"
            routerLinkActive="bg-slate-200 font-medium"
            class="block rounded px-3 py-1.5 text-sm hover:bg-slate-100"
            >Light / dark theme switch</a
          >
          <a
            routerLink="/editor-handle"
            routerLinkActive="bg-slate-200 font-medium"
            class="block rounded px-3 py-1.5 text-sm hover:bg-slate-100"
            >Editor handle: undo, format, wrap</a
          >
          <a
            routerLink="/status-panel"
            routerLinkActive="bg-slate-200 font-medium"
            class="block rounded px-3 py-1.5 text-sm hover:bg-slate-100"
            >Status panel</a
          >
          <a
            routerLink="/placeholder"
            routerLinkActive="bg-slate-200 font-medium"
            class="block rounded px-3 py-1.5 text-sm hover:bg-slate-100"
            >Placeholder</a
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
