import { Component } from '@angular/core';
import { autocompletion, completeFromList, startCompletion } from '@codemirror/autocomplete';
import {
  NgxCodeMirrorEditor,
  provideCodeMirror,
  withExtensions,
  type CodeMirrorEditor,
} from '@obsidiancodes/ngx-codemirror';
import { NgxCodeMirrorCompletionOptionDirective } from '@obsidiancodes/ngx-codemirror/autocomplete';

const words = completeFromList([
  { label: 'const', type: 'keyword', detail: 'declaration', boost: 1 },
  { label: 'console', type: 'variable' },
  { label: 'continue', type: 'keyword' },
  { label: 'fetch', type: 'function', detail: '(input, init?)', boost: 1 },
  { label: 'function', type: 'keyword', detail: 'declaration' },
]);

@Component({
  selector: 'app-completion-row-content',
  imports: [NgxCodeMirrorCompletionOptionDirective, NgxCodeMirrorEditor],
  providers: [provideCodeMirror({}, withExtensions([autocompletion({ override: [words] })]))],
  template: `
    <h1 class="text-xl font-semibold">Completion row content</h1>
    <p class="mt-2 text-sm text-slate-500">
      Type <kbd>co</kbd> or <kbd>f</kbd>. Boosted completions get a star at the end of their row.
    </p>

    <ngx-code-mirror-editor class="h-64" aria-label="Source" #editor="ngxCodeMirror">
      <!-- CodeMirror's parts: icon 20, label 50, detail 80. So 90 is after all of them. -->
      <ng-template ngxCodeMirrorCompletionOption [position]="90" let-completion>
        @if (completion.boost) {
          <span class="ml-2 text-amber-500" title="Recommended">★</span>
        }
      </ng-template>
    </ngx-code-mirror-editor>

    <button type="button" class="btn" (click)="complete(editor)">Show completions</button>
  `,
})
export class CompletionRowContent {
  protected complete(editor: CodeMirrorEditor): void {
    editor.view()?.focus();
    editor.run(startCompletion);
  }
}
