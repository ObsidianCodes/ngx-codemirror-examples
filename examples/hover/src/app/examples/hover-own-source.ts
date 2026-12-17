import { Component, Injectable, inject } from '@angular/core';
import {
  NgxCodeMirrorEditor,
  NgxCodeMirrorHoverTooltipDirective,
  provideCodeMirror,
  withHoverSource,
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

@Injectable({ providedIn: 'root' })
export class MethodDocs {
  get(name: string): string | undefined {
    return Object.hasOwn(DOCS, name) ? DOCS[name] : undefined;
  }
}

@Component({
  selector: 'app-hover-own-source',
  imports: [NgxCodeMirrorEditor, NgxCodeMirrorHoverTooltipDirective],
  providers: [
    provideCodeMirror(
      {},
      withHoverSource(() => {
        // The factory runs once, in an injection context.
        const docs = inject(MethodDocs);
        return ({ state }, pos) => {
          const range = state.wordAt(pos);
          if (!range) return null;
          const name = state.sliceDoc(range.from, range.to);
          const doc = docs.get(name);
          // null: no tooltip at all, not an empty box.
          return doc ? { pos: range.from, end: range.to, above: true, data: { name, doc } } : null;
        };
      }),
    ),
  ],
  template: `
    <h1 class="text-xl font-semibold">Hover: own source</h1>
    <p class="mt-2 text-sm text-slate-500">
      Rest the pointer on <code>filter</code>, <code>map</code> or <code>reduce</code>. Other words
      show nothing.
    </p>

    <ngx-code-mirror-editor [doc]="source" aria-label="Source">
      <ng-template ngxCodeMirrorHoverTooltip let-method>
        <div class="max-w-xs px-2 py-1">
          <code class="font-semibold">{{ method.name }}()</code>
          <p>{{ method.doc }}</p>
        </div>
      </ng-template>
    </ngx-code-mirror-editor>
  `,
})
export class HoverOwnSource {
  protected readonly source = SOURCE;
}
