import { Component } from '@angular/core';
import {
  NgxCodeMirrorEditor,
  NgxCodeMirrorHoverTooltipDirective,
} from '@obsidiancodes/ngx-codemirror';

@Component({
  selector: 'app-hover-word',
  imports: [NgxCodeMirrorEditor, NgxCodeMirrorHoverTooltipDirective],
  template: `
    <h1 class="text-xl font-semibold">Hover: word under the pointer</h1>
    <p class="mt-2 text-sm text-slate-500">
      Rest the pointer on any word. This is the default source: no provider needed.
    </p>

    <ngx-code-mirror-editor [doc]="source" aria-label="Source">
      <ng-template ngxCodeMirrorHoverTooltip let-word>
        <div class="px-2 py-1">
          <strong>{{ word.text }}</strong> at {{ word.from }}–{{ word.to }}
        </div>
      </ng-template>
    </ngx-code-mirror-editor>
  `,
})
export class HoverWord {
  protected readonly source = `function greet(name) {
  const message = 'Hello, ' + name;
  return message;
}
`;
}
