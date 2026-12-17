import { Component, Injectable, computed, inject, signal } from '@angular/core';
import { foldGutter } from '@codemirror/language';
import { openSearchPanel, search, searchKeymap } from '@codemirror/search';
import { keymap } from '@codemirror/view';
import {
  NgxCodeMirrorEditor,
  provideCodeMirror,
  withExtensions,
} from '@obsidiancodes/ngx-codemirror';
import { withPhraseFactory, type CodeMirrorPhrases } from '@obsidiancodes/ngx-codemirror/i18n';

const SPANISH: CodeMirrorPhrases = {
  Find: 'Buscar',
  Replace: 'Reemplazar',
  next: 'siguiente',
  previous: 'anterior',
  all: 'todo',
  'match case': 'mayúsculas',
  regexp: 'expresión regular',
  'by word': 'palabra completa',
  replace: 'reemplazar',
  'replace all': 'reemplazar todo',
  close: 'cerrar',
  'Fold line': 'Plegar línea',
  'Unfold line': 'Desplegar línea',
};

/** Stand-in for your translation service. */
@Injectable({ providedIn: 'root' })
export class Language {
  readonly current = signal<'en' | 'es'>('en');
  /** Missing keys stay in English, so English needs none. */
  readonly phrases = computed<CodeMirrorPhrases>(() => (this.current() === 'es' ? SPANISH : {}));
}

@Component({
  selector: 'app-runtime-language-switch',
  imports: [NgxCodeMirrorEditor],
  providers: [
    provideCodeMirror(
      {},
      withExtensions([search({ top: true }), keymap.of(searchKeymap), foldGutter()]),
      withPhraseFactory(() => inject(Language).phrases),
    ),
  ],
  template: `
    <h1 class="text-xl font-semibold">Runtime language switch</h1>
    <p class="mt-2 text-sm text-slate-500">
      Open CodeMirror's own search panel, then switch language. The text changes in place.
    </p>

    <ngx-code-mirror-editor [doc]="source" aria-label="Source" #editor="ngxCodeMirror" />

    <div class="flex gap-2">
      <button
        type="button"
        class="btn"
        (click)="language.current.set(language.current() === 'en' ? 'es' : 'en')"
      >
        {{ language.current() === 'en' ? 'Switch to Spanish' : 'Switch to English' }}
      </button>
      <button type="button" class="btn" (click)="editor.run(openSearch)">Open search</button>
    </div>
  `,
})
export class RuntimeLanguageSwitch {
  protected readonly language = inject(Language);
  protected readonly openSearch = openSearchPanel;
  protected readonly source = `function greet(name) {
  return 'Hello, ' + name;
}
`;
}
