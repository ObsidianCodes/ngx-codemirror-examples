import { Component } from '@angular/core';
import { autocompletion, completeFromList, startCompletion } from '@codemirror/autocomplete';
import {
  NgxCodeMirrorEditor,
  provideCodeMirror,
  withExtensions,
  type CodeMirrorEditor,
} from '@obsidiancodes/ngx-codemirror';
import { NgxCodeMirrorCompletionInfoDirective } from '@obsidiancodes/ngx-codemirror/autocomplete';

const words = completeFromList([
  { label: 'const', type: 'keyword', info: 'Declares a constant.' },
  { label: 'console', type: 'variable', info: 'The browser console.' },
  { label: 'continue', type: 'keyword', info: 'Skips to the next loop iteration.' },
  { label: 'fetch', type: 'function', info: 'Makes a network request.' },
  { label: 'function', type: 'keyword', info: 'Declares a function.' },
]);

@Component({
  selector: 'app-completion-info-box',
  imports: [NgxCodeMirrorCompletionInfoDirective, NgxCodeMirrorEditor],
  providers: [provideCodeMirror({}, withExtensions([autocompletion({ override: [words] })]))],
  template: `
    <h1 class="text-xl font-semibold">Completion info box</h1>
    <p class="mt-2 text-sm text-slate-500">
      Type <kbd>co</kbd> or <kbd>f</kbd>, then move through the list. The box next to it is the
      template.
    </p>

    <ngx-code-mirror-editor class="h-64" aria-label="Source" #editor="ngxCodeMirror">
      <ng-template ngxCodeMirrorCompletionInfo let-completion>
        <strong>{{ completion.label }}</strong>
        <span class="ml-2 rounded bg-slate-700 px-1.5 text-xs text-white">{{
          completion.type
        }}</span>
        <p>{{ completion.info }}</p>
      </ng-template>
    </ngx-code-mirror-editor>

    <button type="button" class="btn" (click)="complete(editor)">Show completions</button>
  `,
})
export class CompletionInfoBox {
  protected complete(editor: CodeMirrorEditor): void {
    editor.view()?.focus();
    editor.run(startCompletion);
  }
}
