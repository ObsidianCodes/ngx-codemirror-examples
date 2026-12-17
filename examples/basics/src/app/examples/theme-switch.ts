import { Component, Injectable, inject, signal } from '@angular/core';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView } from '@codemirror/view';
import {
  CODE_MIRROR_THEME_MODE,
  NgxCodeMirrorEditor,
  provideCodeMirror,
  withTheme,
  type CodeMirrorThemeMode,
} from '@obsidiancodes/ngx-codemirror';

/** Your app knows which mode it is in. Editors only read `mode`. */
@Injectable({ providedIn: 'root' })
export class AppTheme {
  readonly mode = signal<CodeMirrorThemeMode>('light');

  toggle(): void {
    this.mode.update((mode) => (mode === 'dark' ? 'light' : 'dark'));
  }
}

const myLight = EditorView.theme({
  '&': { backgroundColor: '#fbfbfd' },
  '.cm-gutters': { backgroundColor: '#eef0f4', color: '#6b7280' },
});

@Component({
  selector: 'app-theme-switch',
  imports: [NgxCodeMirrorEditor],
  // In a real app these two usually go in app.config.ts.
  providers: [
    provideCodeMirror({}, withTheme({ light: myLight, dark: oneDark })),
    { provide: CODE_MIRROR_THEME_MODE, useFactory: () => inject(AppTheme).mode },
  ],
  template: `
    <h1 class="text-xl font-semibold">Light / dark theme switch</h1>
    <p class="mt-2 text-sm text-slate-500">
      Type something, then switch. The theme changes in place: text, cursor and undo history stay.
    </p>

    <ngx-code-mirror-editor [doc]="source" aria-label="Themed editor" />

    <button type="button" class="btn" (click)="theme.toggle()">
      Switch to {{ theme.mode() === 'dark' ? 'light' : 'dark' }}
    </button>
  `,
})
export class ThemeSwitch {
  protected readonly theme = inject(AppTheme);
  protected readonly source = `function greet(name) {
  return 'Hello, ' + name;
}
`;
}
