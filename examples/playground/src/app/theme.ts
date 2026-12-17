import { Injectable, signal } from '@angular/core';
import type { CodeMirrorThemeMode } from '@obsidiancodes/ngx-codemirror';

/** The app's theme. Editors follow `mode` through CODE_MIRROR_THEME_MODE, see app.config.ts. */
@Injectable({ providedIn: 'root' })
export class AppTheme {
  readonly mode = signal<CodeMirrorThemeMode>('dark');

  toggle(): void {
    this.mode.update((mode) => (mode === 'dark' ? 'light' : 'dark'));
  }
}
