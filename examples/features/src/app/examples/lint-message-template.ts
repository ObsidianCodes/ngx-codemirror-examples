import { Component } from '@angular/core';
import { lintGutter, linter, openLintPanel, type Diagnostic } from '@codemirror/lint';
import {
  NgxCodeMirrorEditor,
  provideCodeMirror,
  withExtensions,
} from '@obsidiancodes/ngx-codemirror';
import { NgxCodeMirrorLintMessageDirective } from '@obsidiancodes/ngx-codemirror/lint';

/** Two small rules. The linting is CodeMirror's: the library only renders the message. */
const rules = linter((view) => {
  const found: Diagnostic[] = [];
  for (const match of view.state.doc.toString().matchAll(/\b(?:var|debugger)\b/g)) {
    const isVar = match[0] === 'var';
    found.push({
      from: match.index,
      to: match.index + match[0].length,
      severity: isVar ? 'warning' : 'error',
      message: isVar ? 'Use let or const instead of var.' : 'Remove this debugger statement.',
    });
  }
  return found;
});

@Component({
  selector: 'app-lint-message-template',
  imports: [NgxCodeMirrorEditor, NgxCodeMirrorLintMessageDirective],
  providers: [provideCodeMirror({}, withExtensions([rules, lintGutter()]))],
  template: `
    <h1 class="text-xl font-semibold">Lint message template</h1>
    <p class="mt-2 text-sm text-slate-500">
      Rest the pointer on an underlined word or a gutter marker, or open the panel. All three use
      the same template.
    </p>

    <ngx-code-mirror-editor [doc]="source" aria-label="Source" #editor="ngxCodeMirror">
      <ng-template ngxCodeMirrorLintMessage let-diagnostic>
        <span
          class="mr-2 rounded px-1.5 py-0.5 text-xs font-semibold text-white"
          [class]="diagnostic.severity === 'error' ? 'bg-red-700' : 'bg-amber-700'"
          >{{ diagnostic.severity }}</span>{{ diagnostic.message }}
      </ng-template>
    </ngx-code-mirror-editor>

    <button type="button" class="btn" (click)="editor.run(openPanel)">Open lint panel</button>
  `,
})
export class LintMessageTemplate {
  protected readonly openPanel = openLintPanel;
  protected readonly source = `function greet(name) {
  var message = 'Hello, ' + name;
  debugger;
  return message;
}
`;
}
