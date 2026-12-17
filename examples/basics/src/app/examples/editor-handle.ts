import { Component, Directive, booleanAttribute, inject, input, signal } from '@angular/core';
import { undo, undoDepth } from '@codemirror/commands';
import { EditorView } from '@codemirror/view';
import {
  CODE_MIRROR_EDITOR,
  NgxCodeMirrorEditor,
  NgxCodeMirrorPanel,
} from '@obsidiancodes/ngx-codemirror';

/** Lives inside the editor, so it can inject the handle. */
@Component({
  selector: 'app-undo-button',
  template: `
    <button type="button" class="btn" [disabled]="!canUndo()" (click)="editor.run(undo)">
      Undo
    </button>
  `,
})
export class UndoButton {
  protected readonly editor = inject(CODE_MIRROR_EDITOR);
  protected readonly canUndo = this.editor.select((state) => undoDepth(state) > 0);
  protected readonly undo = undo;
}

/** Adds an extension to one editor. It is replaced whenever `appWrap` changes. */
@Directive({ selector: 'ngx-code-mirror-editor[appWrap]' })
export class WrapDirective {
  readonly appWrap = input(true, { transform: booleanAttribute });

  constructor() {
    inject(CODE_MIRROR_EDITOR).extension(() => (this.appWrap() ? EditorView.lineWrapping : []));
  }
}

/** Stand-in for a real formatter: indents by braces and trims trailing spaces. */
function format(code: string): string {
  let depth = 0;
  return code
    .split('\n')
    .map((line) => {
      const text = line.trim();
      if (text.startsWith('}')) depth = Math.max(0, depth - 1);
      const indented = text && '  '.repeat(depth) + text;
      if (text.endsWith('{')) depth++;
      return indented;
    })
    .join('\n');
}

@Component({
  selector: 'app-editor-handle',
  imports: [NgxCodeMirrorEditor, NgxCodeMirrorPanel, UndoButton, WrapDirective],
  template: `
    <h1 class="text-xl font-semibold">Editor handle: undo, format, wrap</h1>
    <p class="mt-2 text-sm text-slate-500">
      Type to enable Undo. Format uses <code>setDoc()</code>, which keeps the cursor and history.
    </p>

    <ngx-code-mirror-editor
      [doc]="source"
      [appWrap]="wrap()"
      aria-label="Source"
      #editor="ngxCodeMirror"
    >
      <ngx-code-mirror-panel top>
        <div class="flex items-center gap-2 p-2">
          <app-undo-button />
          <button type="button" class="btn" (click)="editor.setDoc(format(editor.getText()))">
            Format
          </button>
          <label class="flex items-center gap-1 text-sm">
            <input type="checkbox" [checked]="wrap()" (change)="wrap.set(!wrap())" /> Wrap lines
          </label>
        </div>
      </ngx-code-mirror-panel>
    </ngx-code-mirror-editor>
  `,
})
export class EditorHandle {
  protected readonly wrap = signal(false);
  protected readonly format = format;
  protected readonly source = `function greet(name) {
const message = 'Hello, ' + name;
    if (!name) {
return 'Hello, stranger';
  }
return message;
}

// A long line to try wrapping on: the quick brown fox jumps over the lazy dog, then turns around and jumps back over the dog once more, just to be sure.
`;
}
