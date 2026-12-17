import { Component, inject, signal } from '@angular/core';
import {
  CODE_MIRROR_EDITOR,
  NgxCodeMirrorEditor,
  NgxCodeMirrorPanel,
  NgxCodeMirrorPanelContent,
  NgxCodeMirrorPanelHeader,
} from '@obsidiancodes/ngx-codemirror';

/** `select()` turns any piece of editor state into a signal. */
@Component({
  selector: 'app-cursor-position',
  template: `{{ position() }}`,
})
export class CursorPosition {
  protected readonly position = inject(CODE_MIRROR_EDITOR).select((state) => {
    const head = state.selection.main.head;
    const line = state.doc.lineAt(head);
    return `Line ${line.number}, column ${head - line.from + 1}`;
  });
}

@Component({
  selector: 'app-status-panel',
  imports: [
    CursorPosition,
    NgxCodeMirrorEditor,
    NgxCodeMirrorPanel,
    NgxCodeMirrorPanelContent,
    NgxCodeMirrorPanelHeader,
  ],
  template: `
    <h1 class="text-xl font-semibold">Status panel</h1>
    <p class="mt-2 text-sm text-slate-500">
      Move the cursor or type. A panel is open for as long as it exists, so <code>&#64;if</code>
      opens and closes it.
    </p>

    <ngx-code-mirror-editor [doc]="source" aria-label="Source" #editor="ngxCodeMirror">
      @if (showStatus()) {
        <ngx-code-mirror-panel>
          <div class="flex gap-4 px-3 py-1 text-xs">
            <ngx-code-mirror-panel-header><app-cursor-position /></ngx-code-mirror-panel-header>
            <ngx-code-mirror-panel-content>
              {{ editor.doc()?.lines }} lines, {{ editor.doc()?.length }} characters
            </ngx-code-mirror-panel-content>
          </div>
        </ngx-code-mirror-panel>
      }
    </ngx-code-mirror-editor>

    <button type="button" class="btn" (click)="showStatus.set(!showStatus())">
      {{ showStatus() ? 'Hide' : 'Show' }} status
    </button>
  `,
})
export class StatusPanel {
  protected readonly showStatus = signal(true);
  protected readonly source = `const list = [1, 2, 3];
const total = list.reduce((sum, n) => sum + n, 0);
console.log(total);
`;
}
