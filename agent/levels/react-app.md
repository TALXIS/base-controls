# Level 1: a React app

A React app outside Power Apps: a single-page app, a page inside another product, a test harness. There is no `window.Xrm`, no PCF context and no Dataverse. Every control works on what the library keeps in memory, so build the whole app from the controls and the library's own infrastructure: `App`, providers, stores, theming, labels.

## What you have

| Need | Use | Read |
|---|---|---|
| The root | `App`, once, around the whole tree. It builds a stand-in PCF context from its `userSettings` and installs a stand-in `window.Xrm` | `setup.md` |
| Records | `MemoryDataProvider` over an array; a `MemoryDataProvider` subclass that saves to your API; a `DataProvider` subclass for an API that sorts, filters and pages itself | `data-providers.md` |
| One record to view or edit | `Form.Root` over `createMemoryRecord`; `Form.Xrm.Root` to lay it out from a FormXml | `form.md` |
| Amounts, dates, percentages | `usePcfContext().formatting` and its `parser`, in the culture of `App`'s `userSettings` | `client-libraries.md` |
| State the user comes back to | `App`'s `stateStore`, a control's `stateKey` | `state-and-layout.md` |
| Personal views | `createLocalStorageUserQueriesModule`, or `createUserQueriesModule` with a store of your own | `dataset-control.md` |
| Task plans and their modules | `MemoryTaskStore` and the `createMemory…Module` factories | `task-grid.md` |
| Brand colours, dark mode, wording, language | `App`'s `appTheme`, `labels`, `userSettings` | `theming.md`, `localization.md` |
| Content away from the page's CSS | `createIsolatedComponent` | `state-and-layout.md` |
| Alerts and confirmations | `usePcfContext().navigation.openAlertDialog`, `openConfirmDialog`, `openErrorDialog`: the browser's own dialogs | `state-and-layout.md` |

## What you do not have

These need `window.Xrm`, a PCF host or Dataverse. Do not use them and do not suggest them, unless the page is inside a model-driven app and its `Xrm` is set before `App` renders (the skill's "Find your level").

| Not here | Instead |
|---|---|
| `FetchXmlDataProvider` | `MemoryDataProvider` or a `DataProvider` of your own |
| `PcfApp`, `PcfReactEntry`, the dataset entries, `PcfXrmFormEntry`, `createPcfFrame` | `App`; `createIsolatedComponent` for an iframe |
| `DataverseTaskStore`, `createDataverseUserQueriesModule`, `createTalxisUserQueriesModule`, and every `createDataverse…` or `createTalxis…` module | `MemoryTaskStore`, `createLocalStorageUserQueriesModule`, the `createMemory…` modules, or a store of your own from a module's `createStore` |
| `usePcfContext().webAPI`, `utils`, `device`, `resources`, `factory.getPopupService` | Nothing: they throw. Load data through a provider |
| The rest of `navigation`: `openForm`, `navigateTo`, `openUrl`, `openFile`, `openWebResource`; a host's record form | `grid.hooks.openRecord` opening a `Form` in a `Panel` |
| `Lookup` searching Dataverse; the grid's lookup editor | `onSearch`, a `getEntityMetadata` stand-in on `window.Xrm.Utility`, and `EnableNavigation`/`IsInlineNewEnabled` off (`form.md`, Pitfalls); in a grid, lookups are display-only |
| Bindings, config scripts, web resources | Props, slots and hooks in your code |

## The path

1. Install and add `App` at the root (`setup.md`).
2. Fill the window: every box from `<html>` down to the control has a height. `html, body, #root` at `100%`, `App`'s `className` a full-height flex column, each box in between `flex: 1, minHeight: 0`, and the control `height='100%'` (`fluent-ui.md`, "Filling the window"). Never `position: fixed` or `100vh`, and no padding, title or description around a page that shows a list: its header and view picker are the page's top.
3. Keep the data outside the components, and build each list's provider inside `DatasetControl`'s `onLoad`.
4. Pick each piece from the skill's "What to use" table and change it along the customisation ladder.
5. Build the app around the controls from Fluent UI v8 (`fluent-ui.md`).
6. Typecheck.

## Pitfalls

- **Testing for Power Apps with `!!window.Xrm`** is true once `App` has rendered its stand-in. Decide before rendering (`setup.md`, Pitfalls).
- **A primary column with nowhere to go** draws a link that does nothing. Give it a `grid.hooks.openRecord`, or leave `isPrimary` off (`data-providers.md`, Pitfalls).
- **Values in the wrong culture**: set `App`'s `userSettings`; a provider made outside React takes `formatting` (`client-libraries.md`).
- **React 18's `createRoot`** is outside the peer range: mount with `ReactDOM.render` (`setup.md`, Pitfalls).

## Coming from 1.x

Follow the workflow in `migration.md`, then the `migration/` files for the areas the code imports: `core.md`, `fields.md`, `form.md`, `dataset.md`, `task-grid.md`.
