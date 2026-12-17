import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AppTheme } from './theme';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-root',
  host: { '[class.dark]': "theme.mode() === 'dark'" },
  template: `
    <div class="flex h-dvh bg-white text-slate-900 dark:bg-[#282c34] dark:text-slate-200">
      <main class="min-w-0 flex-1">
        <router-outlet />
      </main>

      @if (menuOpen()) {
        <aside
          id="menu"
          class="flex w-56 shrink-0 flex-col border-l border-slate-200 p-4 text-sm dark:border-slate-700"
        >
          <p
            class="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400"
          >
            ngx-codemirror
          </p>
          <nav aria-label="Examples">
            <a
              routerLink="/"
              routerLinkActive="bg-slate-200 font-medium dark:bg-slate-700"
              ariaCurrentWhenActive="page"
              class="block rounded px-3 py-1.5"
              >Playground</a
            >
          </nav>
          <button
            type="button"
            class="mt-4 cursor-pointer rounded border border-slate-300 px-3 py-1.5 text-left dark:border-slate-600"
            (click)="theme.toggle()"
          >
            {{ theme.mode() === 'dark' ? 'Light theme' : 'Dark theme' }}
          </button>
        </aside>
      }
    </div>

    <button
      type="button"
      class="fixed right-4 bottom-4 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
      [attr.aria-label]="menuOpen() ? 'Close menu' : 'Open menu'"
      [attr.aria-expanded]="menuOpen()"
      aria-controls="menu"
      (click)="menuOpen.set(!menuOpen())"
    >
      <span aria-hidden="true">{{ menuOpen() ? '×' : '☰' }}</span>
    </button>
  `,
})
export class App {
  protected readonly theme = inject(AppTheme);
  protected readonly menuOpen = signal(false);
}
