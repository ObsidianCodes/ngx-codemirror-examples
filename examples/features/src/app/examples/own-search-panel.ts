import { Component } from '@angular/core';
import { openSearchPanel, searchKeymap } from '@codemirror/search';
import { keymap } from '@codemirror/view';
import {
  NgxCodeMirrorEditor,
  provideCodeMirror,
  withExtensions,
} from '@obsidiancodes/ngx-codemirror';
import {
  NgxCodeMirrorReplaceAllDirective,
  NgxCodeMirrorReplaceInputDirective,
  NgxCodeMirrorReplaceNextDirective,
  NgxCodeMirrorSearchCaseSensitiveDirective,
  NgxCodeMirrorSearchCloseDirective,
  NgxCodeMirrorSearchInputDirective,
  NgxCodeMirrorSearchNextDirective,
  NgxCodeMirrorSearchPanel,
  NgxCodeMirrorSearchPreviousDirective,
} from '@obsidiancodes/ngx-codemirror/search';

@Component({
  selector: 'app-own-search-panel',
  imports: [
    NgxCodeMirrorEditor,
    NgxCodeMirrorReplaceAllDirective,
    NgxCodeMirrorReplaceInputDirective,
    NgxCodeMirrorReplaceNextDirective,
    NgxCodeMirrorSearchCaseSensitiveDirective,
    NgxCodeMirrorSearchCloseDirective,
    NgxCodeMirrorSearchInputDirective,
    NgxCodeMirrorSearchNextDirective,
    NgxCodeMirrorSearchPanel,
    NgxCodeMirrorSearchPreviousDirective,
  ],
  providers: [provideCodeMirror({}, withExtensions([keymap.of(searchKeymap)]))],
  template: `
    <h1 class="text-xl font-semibold">Own search panel with replace</h1>
    <p class="mt-2 text-sm text-slate-500">
      Click in the editor and press Ctrl-F (Cmd-F on a Mac), or use the button. Escape closes it.
    </p>

    <ngx-code-mirror-editor [doc]="source" aria-label="Source" #editor="ngxCodeMirror">
      <ngx-code-mirror-search-panel top>
        <div class="flex flex-wrap items-center gap-2 p-2">
          <input class="field" ngxCodeMirrorSearchInput placeholder="Find" aria-label="Find" />
          <button type="button" class="btn" ngxCodeMirrorSearchPrevious>Previous</button>
          <button type="button" class="btn" ngxCodeMirrorSearchNext>Next</button>
          <label class="flex items-center gap-1">
            <input ngxCodeMirrorSearchCaseSensitive /> Match case
          </label>
          <button type="button" class="btn ml-auto" ngxCodeMirrorSearchClose>Close</button>
        </div>
        <div class="flex flex-wrap items-center gap-2 px-2 pb-2">
          <input
            class="field"
            ngxCodeMirrorReplaceInput
            placeholder="Replace"
            aria-label="Replace"
          />
          <button type="button" class="btn" ngxCodeMirrorReplaceNext>Replace</button>
          <button type="button" class="btn" ngxCodeMirrorReplaceAll>Replace all</button>
        </div>
      </ngx-code-mirror-search-panel>
    </ngx-code-mirror-editor>

    <button type="button" class="btn" (click)="editor.run(openSearch)">Open search</button>
  `,
  styles: `
    .field {
      padding: 4px 8px;
      border: 1px solid #cbd5e1;
      border-radius: 4px;
      background: white;
    }
  `,
})
export class OwnSearchPanel {
  protected readonly openSearch = openSearchPanel;
  protected readonly source = `const apple = 'apple';
const Apple = 'Apple';
const pineapple = 'pine' + apple;

function findApple(list) {
  return list.find((item) => item === apple);
}
`;
}
