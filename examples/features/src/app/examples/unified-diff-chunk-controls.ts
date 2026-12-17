import { Component } from '@angular/core';
import { goToNextChunk, goToPreviousChunk } from '@codemirror/merge';
import { NgxCodeMirrorPanel } from '@obsidiancodes/ngx-codemirror';
import {
  NgxCodeMirrorAcceptChunkDirective,
  NgxCodeMirrorChunkControlsDirective,
  NgxCodeMirrorRejectChunkDirective,
  NgxCodeMirrorUnifiedDiffEditor,
} from '@obsidiancodes/ngx-codemirror/diff/unified';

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
  selector: 'app-unified-diff-chunk-controls',
  imports: [
    NgxCodeMirrorAcceptChunkDirective,
    NgxCodeMirrorChunkControlsDirective,
    NgxCodeMirrorPanel,
    NgxCodeMirrorRejectChunkDirective,
    NgxCodeMirrorUnifiedDiffEditor,
  ],
  template: `
    <h1 class="text-xl font-semibold">Unified diff with own chunk controls</h1>
    <p class="mt-2 text-sm text-slate-500">
      Keep accepts a change, Undo puts the original text back. The panel's buttons act on the change
      at the cursor.
    </p>

    <ngx-code-mirror-unified-diff-editor
      [original]="before"
      [doc]="after"
      aria-label="Changes"
      #diff="ngxCodeMirrorUnifiedDiff"
    >
      <ngx-code-mirror-panel top>
        <div class="flex flex-wrap items-center gap-2 p-2">
          <span class="mr-auto">Changes left: {{ diff.chunks().length }}</span>
          <button type="button" class="btn" (click)="diff.run(previous)">Previous</button>
          <button type="button" class="btn" (click)="diff.run(next)">Next</button>
          <button type="button" class="btn" ngxCodeMirrorAcceptChunk>Keep at cursor</button>
          <button type="button" class="btn" ngxCodeMirrorRejectChunk>Undo at cursor</button>
        </div>
      </ngx-code-mirror-panel>

      <!-- The "!" classes win over CodeMirror's own styles for buttons in this spot. -->
      <ng-template ngxCodeMirrorChunkControls>
        <button
          type="button"
          class="mx-0.5 cursor-pointer rounded! bg-green-700! px-2! text-xs text-white!"
          ngxCodeMirrorAcceptChunk
        >
          Keep
        </button>
        <button
          type="button"
          class="mx-0.5 cursor-pointer rounded! bg-red-700! px-2! text-xs text-white!"
          ngxCodeMirrorRejectChunk
        >
          Undo
        </button>
      </ng-template>
    </ngx-code-mirror-unified-diff-editor>
  `,
})
export class UnifiedDiffChunkControls {
  protected readonly before = BEFORE;
  protected readonly after = AFTER;
  protected readonly next = goToNextChunk;
  protected readonly previous = goToPreviousChunk;
}
