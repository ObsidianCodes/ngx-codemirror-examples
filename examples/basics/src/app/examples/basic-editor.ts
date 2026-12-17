import { Component, signal } from '@angular/core';
import { NgxCodeMirrorEditor } from '@obsidiancodes/ngx-codemirror';

@Component({
  selector: 'app-basic-editor',
  imports: [NgxCodeMirrorEditor],
  template: `
    <h1 class="text-xl font-semibold">Basic editor</h1>
    <p class="mt-2 text-sm text-slate-500">
      Typing never writes back to <code>source</code>. Save asks the editor for its text.
    </p>

    <ngx-code-mirror-editor [doc]="source()" aria-label="Source" #editor="ngxCodeMirror" />

    <button type="button" class="btn" (click)="save(editor.getText())">Save</button>

    @if (saved(); as text) {
      <h2 class="mt-4 text-sm font-semibold">Saved text</h2>
      <pre class="mt-1 rounded bg-slate-100 p-3 text-sm">{{ text }}</pre>
    }
  `,
})
export class BasicEditor {
  protected readonly source = signal('const answer = 42;\nconsole.log(answer);\n');
  protected readonly saved = signal('');

  protected save(text: string): void {
    this.saved.set(text);
  }
}
