import { ApplicationConfig, inject, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import {
  autocompletion,
  closeBrackets,
  closeBracketsKeymap,
  completeFromList,
} from '@codemirror/autocomplete';
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands';
import { javascript } from '@codemirror/lang-javascript';
import {
  bracketMatching,
  defaultHighlightStyle,
  foldGutter,
  foldKeymap,
  syntaxHighlighting,
} from '@codemirror/language';
import { linter, type Diagnostic } from '@codemirror/lint';
import { searchKeymap } from '@codemirror/search';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView, highlightActiveLine, keymap, lineNumbers } from '@codemirror/view';
import {
  CODE_MIRROR_THEME_MODE,
  provideCodeMirror,
  withExtensions,
  withHoverSource,
  withTheme,
} from '@obsidiancodes/ngx-codemirror';
import { routes } from './app.routes';
import { ARRAY_METHODS, describeMethod } from './array-methods';
import { AppTheme } from './theme';

/** One small rule, with a fix. */
const noVar = linter((view) => {
  const found: Diagnostic[] = [];
  for (const match of view.state.doc.toString().matchAll(/^var\b/gm)) {
    found.push({
      from: match.index,
      to: match.index + match[0].length,
      severity: 'warning',
      message: 'Use let or const instead of var.',
      actions: [
        {
          name: 'Use const',
          apply: (v, from, to) => v.dispatch({ changes: { from, to, insert: 'const' } }),
        },
      ],
    });
  }
  return found;
});

const light = EditorView.theme({
  '&': { backgroundColor: 'white' },
  '.cm-gutters': { backgroundColor: '#f8fafc', color: '#64748b' },
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: CODE_MIRROR_THEME_MODE, useFactory: () => inject(AppTheme).mode },
    provideCodeMirror(
      { tabSize: 2 },
      // CodeMirror's own extensions, exactly as their packages export them.
      withExtensions([
        lineNumbers(),
        foldGutter(),
        history(),
        bracketMatching(),
        closeBrackets(),
        highlightActiveLine(),
        javascript(),
        syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
        noVar,
        autocompletion({
          override: [completeFromList(ARRAY_METHODS.map((label) => ({ label, type: 'method' })))],
        }),
        keymap.of([
          ...closeBracketsKeymap,
          ...defaultKeymap,
          ...searchKeymap,
          ...historyKeymap,
          ...foldKeymap,
        ]),
      ]),
      withTheme({ light, dark: oneDark }),
      withHoverSource(() => ({ state }, pos) => {
        const range = state.wordAt(pos);
        if (!range) return null;
        const name = state.sliceDoc(range.from, range.to);
        const doc = describeMethod(name);
        return doc ? { pos: range.from, end: range.to, above: true, data: { name, doc } } : null;
      }),
    ),
  ],
};
