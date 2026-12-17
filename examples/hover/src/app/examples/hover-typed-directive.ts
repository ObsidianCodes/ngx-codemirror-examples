import { Component, Directive, Injectable } from '@angular/core';
import type { EditorView } from '@codemirror/view';
import {
  CODE_MIRROR_HOVER_SOURCE,
  NgxCodeMirrorEditor,
  NgxCodeMirrorHoverTooltipDirective,
  type CodeMirrorHover,
  type CodeMirrorHoverSource,
} from '@obsidiancodes/ngx-codemirror';

const DOCS: Record<string, string> = {
  map: 'Returns a new array with the result of calling a function on every element.',
  filter: 'Returns a new array with the elements that pass a test.',
  reduce: 'Combines all elements into a single value.',
};

const SOURCE = `const prices = [5, 12, 30];
const total = prices
  .filter((price) => price > 10)
  .map((price) => price * 1.2)
  .reduce((sum, price) => sum + price, 0);
`;

export interface MethodInfo {
  readonly name: string;
  readonly doc: string;
}

@Injectable()
export class MethodHover implements CodeMirrorHoverSource<MethodInfo> {
  hoverAt({ state }: EditorView, pos: number): CodeMirrorHover<MethodInfo> | null {
    const range = state.wordAt(pos);
    if (!range) return null;
    const name = state.sliceDoc(range.from, range.to);
    if (!Object.hasOwn(DOCS, name)) return null;
    return { pos: range.from, end: range.to, above: true, data: { name, doc: DOCS[name] } };
  }
}

/** The library's tooltip plus its own source, with a typed `let-method`. */
@Directive({
  selector: 'ng-template[appMethodHover]',
  hostDirectives: [
    { directive: NgxCodeMirrorHoverTooltipDirective, inputs: ['hoverTime', 'hideOnChange'] },
  ],
  providers: [MethodHover, { provide: CODE_MIRROR_HOVER_SOURCE, useExisting: MethodHover }],
})
export class MethodHoverDirective {
  static ngTemplateContextGuard(
    _directive: MethodHoverDirective,
    context: unknown,
  ): context is { $implicit: MethodInfo } {
    return true;
  }
}

@Component({
  selector: 'app-hover-typed-directive',
  imports: [MethodHoverDirective, NgxCodeMirrorEditor],
  template: `
    <h1 class="text-xl font-semibold">Hover: typed directive</h1>
    <p class="mt-2 text-sm text-slate-500">
      Rest the pointer on <code>filter</code>, <code>map</code> or <code>reduce</code>. In the
      template, <code>method</code> is a <code>MethodInfo</code>: a typo fails the build.
    </p>

    <ngx-code-mirror-editor [doc]="source" aria-label="Source">
      <ng-template appMethodHover [hoverTime]="100" let-method>
        <div class="max-w-xs px-2 py-1">
          <code class="font-semibold">{{ method.name }}()</code>
          <p>{{ method.doc }}</p>
        </div>
      </ng-template>
    </ngx-code-mirror-editor>
  `,
})
export class HoverTypedDirective {
  protected readonly source = SOURCE;
}
