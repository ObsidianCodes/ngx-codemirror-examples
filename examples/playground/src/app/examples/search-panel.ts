import { Component } from '@angular/core';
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

/** Put it inside an editor: it finds that editor through DI. Hidden until Mod-F opens it. */
@Component({
  selector: 'app-search-panel',
  imports: [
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
  template: `
    <ngx-code-mirror-search-panel top>
      <div class="flex flex-wrap items-center gap-2 p-2 text-sm">
        <input class="field" ngxCodeMirrorSearchInput placeholder="Find" aria-label="Find" />
        <button type="button" class="btn" ngxCodeMirrorSearchPrevious>Previous</button>
        <button type="button" class="btn" ngxCodeMirrorSearchNext>Next</button>
        <label class="flex items-center gap-1">
          <input ngxCodeMirrorSearchCaseSensitive /> Match case
        </label>
        <input class="field" ngxCodeMirrorReplaceInput placeholder="Replace" aria-label="Replace" />
        <button type="button" class="btn" ngxCodeMirrorReplaceNext>Replace</button>
        <button type="button" class="btn" ngxCodeMirrorReplaceAll>Replace all</button>
        <button type="button" class="btn ml-auto" ngxCodeMirrorSearchClose>Close</button>
      </div>
    </ngx-code-mirror-search-panel>
  `,
})
export class SearchPanel {}
