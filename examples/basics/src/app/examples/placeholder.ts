import { Component } from '@angular/core';
import { NgxCodeMirrorEditor, NgxCodeMirrorPlaceholder } from '@obsidiancodes/ngx-codemirror';

@Component({
  selector: 'app-placeholder',
  imports: [NgxCodeMirrorEditor, NgxCodeMirrorPlaceholder],
  template: `
    <h1 class="text-xl font-semibold">Placeholder</h1>
    <p class="mt-2 text-sm text-slate-500">
      Shown while the editor is empty. It is a template, so it can hold any markup.
    </p>

    <ngx-code-mirror-editor aria-label="Query" #editor="ngxCodeMirror">
      <ngx-code-mirror-placeholder>
        Type a query, like <em>status = 'open'</em>
      </ngx-code-mirror-placeholder>
    </ngx-code-mirror-editor>

    <div class="flex gap-2">
      <button type="button" class="btn" (click)="editor.open(sample)">Fill in</button>
      <button type="button" class="btn" (click)="editor.open('')">Clear</button>
    </div>
  `,
})
export class Placeholder {
  protected readonly sample = "status = 'open'";
}
