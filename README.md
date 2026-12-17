# ngx-codemirror examples

Runnable [StackBlitz](https://stackblitz.com) examples for [`@obsidiancodes/ngx-codemirror`](https://www.npmjs.com/package/@obsidiancodes/ngx-codemirror). Docs: https://ngx-codemirror.obsidiancodes.com

- 4 standalone Angular apps in `examples/`, 1 route per example.
- StackBlitz link opens the app folder, the example file, and its route.
- Each app `package.json` = plain versions (no `workspace:`/`catalog:`) → works outside this pnpm workspace.

## playground

Docs landing page demo. Main route = editor only. `.github/workflows/playground.yml` deploys it on push to `main`: https://obsidiancodes.github.io/ngx-codemirror-examples/

| Example | Route | Open |
|---|---|---|
| Playground | `/` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/playground?file=src/app/examples/playground.ts&initialpath=/) |

## basics

| Example | Route | Open |
|---|---|---|
| Basic editor | `/basic-editor` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/basics?file=src/app/examples/basic-editor.ts&initialpath=/basic-editor) |
| Light / dark theme switch | `/theme-switch` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/basics?file=src/app/examples/theme-switch.ts&initialpath=/theme-switch) |
| Editor handle: undo, format, wrap | `/editor-handle` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/basics?file=src/app/examples/editor-handle.ts&initialpath=/editor-handle) |
| Status panel | `/status-panel` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/basics?file=src/app/examples/status-panel.ts&initialpath=/status-panel) |
| Placeholder | `/placeholder` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/basics?file=src/app/examples/placeholder.ts&initialpath=/placeholder) |

## hover

| Example | Route | Open |
|---|---|---|
| Hover: word under the pointer | `/hover-word` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/hover?file=src/app/examples/hover-word.ts&initialpath=/hover-word) |
| Hover: own source | `/hover-own-source` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/hover?file=src/app/examples/hover-own-source.ts&initialpath=/hover-own-source) |
| Hover: typed directive | `/hover-typed-directive` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/hover?file=src/app/examples/hover-typed-directive.ts&initialpath=/hover-typed-directive) |

## features

| Example | Route | Open |
|---|---|---|
| Signal forms field | `/signal-forms-field` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/features?file=src/app/examples/signal-forms-field.ts&initialpath=/signal-forms-field) |
| Own search panel with replace | `/own-search-panel` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/features?file=src/app/examples/own-search-panel.ts&initialpath=/own-search-panel) |
| Lint message template | `/lint-message-template` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/features?file=src/app/examples/lint-message-template.ts&initialpath=/lint-message-template) |
| Completion info box | `/completion-info-box` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/features?file=src/app/examples/completion-info-box.ts&initialpath=/completion-info-box) |
| Completion row content | `/completion-row-content` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/features?file=src/app/examples/completion-row-content.ts&initialpath=/completion-row-content) |
| Fold placeholder | `/fold-placeholder` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/features?file=src/app/examples/fold-placeholder.ts&initialpath=/fold-placeholder) |
| Runtime language switch | `/runtime-language-switch` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/features?file=src/app/examples/runtime-language-switch.ts&initialpath=/runtime-language-switch) |
| Unified diff with own chunk controls | `/unified-diff-chunk-controls` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/features?file=src/app/examples/unified-diff-chunk-controls.ts&initialpath=/unified-diff-chunk-controls) |
| Split diff with revert controls | `/split-diff-revert-controls` | [StackBlitz](https://stackblitz.com/github/ObsidianCodes/ngx-codemirror-examples/tree/main/examples/features?file=src/app/examples/split-diff-revert-controls.ts&initialpath=/split-diff-revert-controls) |

## Local

```sh
pnpm install
pnpm start:basics    # or start:hover / start:features / start:playground
pnpm build           # all apps
```

## After each merge to `main`

StackBlitz re-imports each app on its first open, and that first page can stay on "Cloning repo". Open 1 link per app, reload if stuck.
