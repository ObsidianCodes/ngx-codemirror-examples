import { Component, signal } from '@angular/core';
import { FormField, form, maxLength, required } from '@angular/forms/signals';
import { NgxCodeMirrorField } from '@obsidiancodes/ngx-codemirror/forms';

@Component({
  selector: 'app-signal-forms-field',
  imports: [FormField, NgxCodeMirrorField],
  template: `
    <h1 class="text-xl font-semibold">Signal forms field</h1>
    <p class="mt-2 text-sm text-slate-500">
      Bound with <code>[formField]</code>, like any other control. Clear it or type past 60
      characters to see the errors.
    </p>

    <ngx-code-mirror-field [formField]="form.code" aria-label="Code" />

    <div class="flex items-center gap-2 text-sm">
      <button type="button" class="btn" (click)="form.code().value.set('const reset = true;')">
        Set value
      </button>
      <button type="button" class="btn" (click)="form.code().value.set('')">Clear</button>
      <span>{{ form.code().valid() ? 'Valid' : 'Invalid' }}</span>
      <span>{{ form.code().touched() ? 'Touched' : 'Untouched' }}</span>
    </div>

    @for (error of form.code().errors(); track error.kind) {
      <p class="mt-2 text-sm text-red-700">{{ error.message }}</p>
    }

    <h2 class="mt-4 text-sm font-semibold">Model</h2>
    <pre class="mt-1 rounded bg-slate-100 p-3 text-sm">{{ model().code }}</pre>
  `,
})
export class SignalFormsField {
  protected readonly model = signal({ code: 'const answer = 42;' });
  protected readonly form = form(this.model, (path) => {
    required(path.code, { message: 'Write some code.' });
    maxLength(path.code, 60, { message: 'At most 60 characters.' });
  });
}
