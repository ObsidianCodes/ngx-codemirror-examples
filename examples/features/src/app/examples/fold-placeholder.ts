import { Component } from '@angular/core';
import { foldAll, foldGutter, foldKeymap, unfoldAll } from '@codemirror/language';
import { keymap } from '@codemirror/view';
import {
  NgxCodeMirrorEditor,
  provideCodeMirror,
  withExtensions,
} from '@obsidiancodes/ngx-codemirror';
import {
  NgxCodeMirrorFoldPlaceholderDirective,
  NgxCodeMirrorUnfoldDirective,
} from '@obsidiancodes/ngx-codemirror/language';

@Component({
  selector: 'app-fold-placeholder',
  imports: [
    NgxCodeMirrorEditor,
    NgxCodeMirrorFoldPlaceholderDirective,
    NgxCodeMirrorUnfoldDirective,
  ],
  // What can be folded comes from javascript(), in app.config.ts.
  providers: [provideCodeMirror({}, withExtensions([foldGutter(), keymap.of(foldKeymap)]))],
  template: `
    <h1 class="text-xl font-semibold">Fold placeholder</h1>
    <p class="mt-2 text-sm text-slate-500">
      Fold with the gutter arrows or the buttons. Click a placeholder to unfold it.
    </p>

    <ngx-code-mirror-editor [doc]="source" aria-label="Source" #editor="ngxCodeMirror">
      <ng-template ngxCodeMirrorFoldPlaceholder let-lines>
        <button
          type="button"
          class="mx-1 cursor-pointer rounded-full bg-blue-700 px-2 text-xs text-white"
          ngxCodeMirrorUnfold
        >
          {{ lines }} {{ lines === 1 ? 'line' : 'lines' }}
        </button>
      </ng-template>
    </ngx-code-mirror-editor>

    <div class="flex gap-2">
      <button type="button" class="btn" (click)="editor.run(foldAll)">Fold all</button>
      <button type="button" class="btn" (click)="editor.run(unfoldAll)">Unfold all</button>
    </div>
  `,
})
export class FoldPlaceholder {
  protected readonly foldAll = foldAll;
  protected readonly unfoldAll = unfoldAll;
  protected readonly source = `function outer() {
  const a = 1;
  function inner() {
    return a + 1;
  }
  return inner();
}

const config = {
  name: 'demo',
  tabs: 2,
};
`;
}
