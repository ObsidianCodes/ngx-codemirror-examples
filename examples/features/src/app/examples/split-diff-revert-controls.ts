import { Component } from '@angular/core';
import { NgxCodeMirrorPanel, provideCodeMirror } from '@obsidiancodes/ngx-codemirror';
import {
  NgxCodeMirrorRevertControlDirective,
  NgxCodeMirrorSplitDiffEditor,
  NgxCodeMirrorSplitDocDirective,
  NgxCodeMirrorSplitOriginalDirective,
  withSplitDiff,
} from '@obsidiancodes/ngx-codemirror/diff/split';

const BEFORE = `function total(items) {
  var sum = 0;
  for (const item of items) {
    sum += item.price;
  }
  return sum;
}

export { total };
`;

const AFTER = `function total(items, tax = 0) {
  let sum = 0;
  for (const item of items) {
    sum += item.price;
  }
  return sum * (1 + tax);
}

export { total };
`;

@Component({
  selector: 'app-split-diff-revert-controls',
  imports: [
    NgxCodeMirrorPanel,
    NgxCodeMirrorRevertControlDirective,
    NgxCodeMirrorSplitDiffEditor,
    NgxCodeMirrorSplitDocDirective,
    NgxCodeMirrorSplitOriginalDirective,
  ],
  providers: [provideCodeMirror({}, withSplitDiff({ revertControls: 'a-to-b' }))],
  template: `
    <h1 class="text-xl font-semibold">Split diff with revert controls</h1>
    <p class="mt-2 text-sm text-slate-500">
      The arrow between the editors brings the original text back for that change. The right side is
      editable.
    </p>

    <ngx-code-mirror-split-diff-editor
      class="h-80"
      [original]="before"
      [doc]="after"
      original-aria-label="Before"
      aria-label="After"
      #diff="ngxCodeMirrorSplitDiff"
    >
      <ngx-code-mirror-split-original>
        <ngx-code-mirror-panel top><div class="px-2 py-1">Before</div></ngx-code-mirror-panel>
      </ngx-code-mirror-split-original>
      <ngx-code-mirror-split-doc>
        <ngx-code-mirror-panel top>
          <div class="px-2 py-1">After (changes: {{ diff.chunks().length }})</div>
        </ngx-code-mirror-panel>
      </ngx-code-mirror-split-doc>

      <ng-template ngxCodeMirrorRevertControl let-direction>
        <button
          type="button"
          class="cursor-pointer font-bold text-blue-700"
          aria-label="Revert this change"
        >
          {{ direction === 'a-to-b' ? '→' : '←' }}
        </button>
      </ng-template>
    </ngx-code-mirror-split-diff-editor>
  `,
})
export class SplitDiffRevertControls {
  protected readonly before = BEFORE;
  protected readonly after = AFTER;
}
