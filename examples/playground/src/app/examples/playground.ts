import { Component } from '@angular/core';
import {
  NgxCodeMirrorEditor,
  NgxCodeMirrorHoverTooltipDirective,
} from '@obsidiancodes/ngx-codemirror';
import { NgxCodeMirrorCompletionInfoDirective } from '@obsidiancodes/ngx-codemirror/autocomplete';
import {
  NgxCodeMirrorFoldPlaceholderDirective,
  NgxCodeMirrorUnfoldDirective,
} from '@obsidiancodes/ngx-codemirror/language';
import { NgxCodeMirrorLintMessageDirective } from '@obsidiancodes/ngx-codemirror/lint';
import { describeMethod } from '../array-methods';
import { PLAYGROUND_SOURCE } from './playground-source';
import { SearchPanel } from './search-panel';

/** Only an editor. The extensions, theme and hover source come from app.config.ts. */
@Component({
  selector: 'app-playground',
  imports: [
    NgxCodeMirrorCompletionInfoDirective,
    NgxCodeMirrorEditor,
    NgxCodeMirrorFoldPlaceholderDirective,
    NgxCodeMirrorHoverTooltipDirective,
    NgxCodeMirrorLintMessageDirective,
    NgxCodeMirrorUnfoldDirective,
    SearchPanel,
  ],
  host: { class: 'block h-full' },
  template: `
    <ngx-code-mirror-editor class="h-full" [doc]="source" aria-label="Playground">
      <ng-template ngxCodeMirrorHoverTooltip let-method>
        <div class="max-w-xs px-3 py-2">
          <code class="font-semibold">{{ method.name }}()</code>
          <p>{{ method.doc }}</p>
        </div>
      </ng-template>

      <ng-template ngxCodeMirrorLintMessage let-diagnostic>
        <span class="mr-2 rounded bg-amber-700 px-1.5 py-0.5 text-xs font-semibold text-white">{{
          diagnostic.severity
        }}</span>{{ diagnostic.message }}
      </ng-template>

      <ng-template ngxCodeMirrorFoldPlaceholder let-lines>
        <button
          type="button"
          class="mx-1 cursor-pointer rounded-full bg-blue-700 px-2 text-xs text-white"
          ngxCodeMirrorUnfold
        >
          {{ lines }} {{ lines === 1 ? 'line' : 'lines' }}
        </button>
      </ng-template>

      <ng-template ngxCodeMirrorCompletionInfo let-completion>
        <strong>{{ completion.label }}()</strong>
        <p>{{ describe(completion.label) }}</p>
      </ng-template>

      <app-search-panel />
    </ngx-code-mirror-editor>
  `,
})
export class Playground {
  protected readonly source = PLAYGROUND_SOURCE;
  protected readonly describe = describeMethod;
}
