---
name: talxis-frontend
description: Build and extend Power Apps UI with @talxis/frontend (formerly @talxis/base-controls) - editable grids (DatasetControl, Grid), task plans with a Gantt chart (TaskGrid, TaskGantt), checklists, record forms, maps, ribbons and controls of your own on its runtime, in a PCF control, a Power Apps code app or a React app such as an HTML web resource in a model-driven app; configuring and scripting the TALXIS Grid and VirtualDataset PCFs and other PCFs built on it from web resources in model-driven apps and the Portal; and upgrading code or PCF setups from @talxis/base-controls 1.x. Use whenever code imports @talxis/frontend, @talxis/base-controls or @talxis/client-libraries, a web resource scripts a PCF built on it (onDatasetControlInitialized, setConfig, setInterceptor), or the task asks for a list, grid, table, form, map, task plan, Gantt chart, checklist or PCF control in a project that has this package.
---

# @talxis/frontend

React controls for business apps on Power Apps: a React 16.8/17 library of finished business UI on Fluent UI v8, the look of Power Apps, with lists that load, sort, filter, edit and save Dataverse records, task plans with a Gantt chart, forms, maps and checklists. The same controls run as PCF controls in model-driven apps, inside code apps, and in a React app of your own; form scripts configure the shipped PCFs built on them. It was published as `@talxis/base-controls` until 2.x. Build an app by putting these parts together, and change them through their extension points. Do not write your own grid, form, map or task tree when one of these fits.

This skill is for projects that use the package; work on the library itself follows that repository's `CLAUDE.md`.

Two packages, two layers:

| Package | Layer | Holds |
|---|---|---|
| `@talxis/frontend/data` | Data | `@talxis/client-libraries` re-exported: data providers (`MemoryDataProvider`, `FetchXmlDataProvider`, `DataProvider` for your API), records, columns and their `DataTypes`, metadata, sorting, filtering, paging, saving, events, and the user's formatting and parsing |
| `@talxis/frontend` | UI | The controls that draw a provider and its records, with their runtimes, slots, hooks and modules |

Data questions (where records come from, how they save, how a value is typed, formatted or parsed) are answered in the data layer: a provider, a record, a column, the formatting. A control only draws them.

## Find your level

Where the code runs decides what exists, so find the level of each task before anything else and read its file. One project can have several: a PCF, and the web resource that scripts it.

| Level | The task is | Signals | Read |
|---|---|---|---|
| 1 | A React app outside Power Apps | None of the below | `levels/react-app.md` |
| 2 | A Power Apps code app | `power.config.json`, `@microsoft/power-apps` | `levels/code-app.md` |
| 3 | A PCF control built with the library | `ControlManifest.Input.xml`, `pcfconfig.json`, a class extending `PcfReactEntry` or a dataset entry | `levels/pcf.md` |
| 4 | Using a PCF built on the library: a shipped one (Grid, VirtualDataset, the Portal's View) or your own, set up through its bindings on a form or view and scripted from a web resource | `talxis_TALXIS.PCF.Grid` or `…VirtualDataset` in `formxml` or `layoutxml`, a form's or view's control bindings, `onDatasetControlInitialized`, `setConfig`, `ClientApiFunctionName`; an old setup has the data-sets `Grid` and `RibbonGroupingDataset`, `Data` and `Columns`, or a script taking `{ dataset }` | `levels/client-script.md` |

Levels 1 to 3 write React with the controls, and the rest of this file is for them. Level 4 writes no React: its level file and `dataset-pcf.md` are what it needs. Upgrading from `@talxis/base-controls` 1.x also starts from the level: each level file's "Coming from 1.x" names the migration files for it. In the tables below, *Levels* says where a row applies, and a blank one means any level. A file name alone is in `references/`.

A React app inside a model-driven app, such as an HTML web resource, is level 1 with one difference: once `window.Xrm` is set to the app's (`parent.Xrm`) before `App` renders, `App` keeps it, and `FetchXmlDataProvider` and the Dataverse stores work there.

## Before you write code

1. Read your level file, then `references/setup.md` once per project: packages, types, `App` (the root every control needs), CSS.
2. Find the task in the table below and read the reference files it names. Read `references/extension-model.md` before any customisation beyond props.
3. Use only APIs these references show. Never guess a prop, slot, hook, module or export. When the skill does not cover something, build that part from Fluent UI (`references/fluent-ui.md`) or ask the user.
4. Reading the package's files under `node_modules/@talxis/` is a last resort, for when the references, a typecheck and the user leave the question open. Read its typings (`dist/index.d.ts`) before its code, and tell the user what the skill was missing.
5. Typecheck what you wrote. The library's types are strict and catch a wrong slot or hook shape.

## What to use

| To build | Use | Read | Levels |
|---|---|---|---|
| A list of records with views, search, paging and a record count, a ribbon, column editing | `DatasetControl` with its parts, and a body | `dataset-control.md`, `data-providers.md` | 1–3 |
| An editable table: sorting, filtering, grouping, totals, row selection, cell ranges with a fill handle, copy and paste | `Grid.ClientSide` (or `Grid.ServerSide`) inside `DatasetControl.Body`, with grid modules (`createCellRangeSelectionModule`, `createClipboardModule` for ranges and the clipboard) | `grid.md` | 1–3 |
| Tasks as a tree, optionally beside a Gantt chart | `TaskGrid.DatasetControl` + `TaskGrid.Root` + `TaskGantt.Root` | `task-grid.md`, `gantt.md` | 1–3 |
| A to-do list | `Checklist.Root` inside a `DatasetControl` | `checklist.md` | 1–3 |
| One record in tabs and sections, validated and saved | `Form` (`Form.Root`, `Form.Tabs`, `Form.Section`, `Form.Field`) | `form.md` | 1–3 |
| A Dataverse form from FormXml | `Form.Xrm.Root` | `form.md` | 1–3 |
| Records with a latitude and longitude as pins | `Map.Leaflet` or `Map.GoogleMaps` inside a `DatasetControl` | `map.md` | 1–3 |
| A bar of commands | `Ribbon.Root`, or `DatasetControl.Ribbon` inside a list | `ribbon.md` | 1–3 |
| Records from memory or your own API | `MemoryDataProvider`, or a `DataProvider` subclass | `data-providers.md` | 1–3 |
| Records from Dataverse | `FetchXmlDataProvider` | `data-providers.md` | 3 |
| An amount, date, percentage or duration shown or typed anywhere | `usePcfContext().formatting` (`formatCurrency`, `formatDateShort`, `format`, `parser`), `record.getFormattedValue` | `client-libraries.md` | 1–3 |
| The app around the controls: navigation, header, page layout, tabs, buttons, empty states | Fluent UI v8: `Stack`, `Text`, `Pivot`, `PrimaryButton`, the library's `CommandBar`; a brand-coloured top bar with a `Ribbon`, and Fluent v9's `NavDrawer` for the navigation, built by hand until the library has an app shell | `fluent-ui.md` | 1–3 |
| Your brand's colours, dark mode | `useThemeBuilder` into `App`'s `appTheme`; `ThemeProvider` for one area | `theming.md` | 1–2; 3 through `PcfApp` (`pcf.md`) |
| Another language, or your own wording | `App`'s `labels` (`CZECH_LABELS` and the other label maps) and `userSettings`; `LabelsProvider` for one part | `localization.md` | 1–2; 3 through `PcfApp` (`pcf.md`) |
| Users coming back to the state they left | `App`'s `stateStore`, `stateKey` | `state-and-layout.md` | 1–2; 3 through `PcfApp` (`pcf.md`) |
| Fitting a narrow space or a phone | compact layout hooks and providers | `state-and-layout.md` | 1–3 |
| A control of your own that loads, fails and retries like the library's | `RuntimeHost` with a `Runtime` subclass | `runtime.md` | 1–3 |
| Code written for `@talxis/base-controls` 1.x: imports that no longer resolve, `XrmForm`, `PcfContextProvider`, task descriptors | The upgrade workflow | `migration.md`, then the `migration/` files for the areas the code uses | 1, 3 |
| The shipped grid PCFs, with no code to compile: Grid on a home page or subgrid, VirtualDataset on a form, the Portal's View; their bindings, `Views` JSON, `{{t 'key'}}` texts and the web resource script | Bindings and the config script | `levels/client-script.md`, `dataset-pcf.md` | 4 |
| A form, view or script set up for the old versions of those PCFs (`Data` and `Columns`, `RibbonGroupingDataset`, `{ controlId, dataset }`, `setInterceptor`, `record.expressions.ui`) | The PCF upgrade workflow | `dataset-pcf.md`, then `migration/dataset-pcf.md` | 4 |
| A Power Apps PCF control: your own UI, a grid over the host's view, views from JSON, a FormXml form, one bound value | `PcfApp`, `PcfReactEntry`, `createPcfFrame`, `PcfBoundDatasetEntry`, `PcfVirtualDatasetEntry`, `PcfXrmFormEntry`, a field control | `levels/pcf.md`, then `pcf.md` | 3 |

## Build with the library's controls

Use a control for every piece of UI it covers, also inside screens, panels and dialogs of your own. Hand-made UI where a control fits is a bug.

| The UI needs | Use, not |
|---|---|
| One record to view or edit, anywhere: a page, a side panel, a dialog, a wizard step | `Form` over `createMemoryRecord` (or the list's record); not Fluent `TextField`s and a save button |
| A new record in a list | a `Form` over a blank `createMemoryRecord` in a `Panel`, opened from the ribbon's *New*; its `save` creates the record and calls `provider.refresh()`. Not `provider.newRecord()`: it is experimental and does not append the record |
| A list or table, even of five rows, or a pick-from-list | `DatasetControl` + `Grid.ClientSide`; not a `DetailsList` or a `<table>` |
| Totals, sums, counts or averages of a list's records, such as income, expenses and a count, or subtotals per type or owner | the grid's totals and grouping: `createAggregationModule()` for a pinned totals row, `createGroupingModule()` with it for subtotals per group, preset with `provider.aggregation.addAggregation` and `provider.grouping.addGroupBy` (`grid.md`); not summary tiles computed above the list |
| Things to tick off | `Checklist` |
| Tasks, phases, a schedule or a timeline | `TaskGrid`, with `TaskGantt` for the timeline |
| Places | `Map.Leaflet` / `Map.GoogleMaps`, which can sit beside the list as another view |
| Buttons that act on records | the ribbon: `DatasetControl.Ribbon`, `Form.Ribbon`, `Ribbon` |
| One value outside a form (a date filter, an amount) | the field controls: `TextField`, `Decimal`, `DateTime`, `Duration`, `Lookup`, `OptionSet`, `TwoOptions` (`form.md`, the fields layer), laid out in `Form.Ui.Section` + `Form.Ui.Cell` |
| A value shown read-only: a progress bar, a coloured status, a date range, a labelled value, a card | the shared pieces `Field.Progress` (`percent` 0–100, `text`, `color?`), `Field.OptionSet` (`label`, `color`), `Field.DateRange`, `Field.Value` (`label`, the value as children), `Field.List`, `Card`; not Fluent's `ProgressIndicator` |
| A message, an error, a validation result | `DatasetControl.Notifications`, `Form.Notifications`, a field's `error`/`errorMessage` |
| A cell, header, pin or command that looks different | that control's slot or part (below), never raw markup |

Fluent UI v8 is for what no control covers: navigation, the header, page layout, headings, a `Pivot` between screens. Build it from Fluent components and Fluent's design rules (`fluent-ui.md`), never from raw markup or another UI kit. A panel or dialog is the library's `Panel` / `Dialog` from `@talxis/frontend` (Fluent's props, drawn in the app theme), with a control inside: a record opened from a list is a `Form` in a `Panel`.

## How to customise, cheapest first

1. **Props.** `enable*` flags, `height`, `stateKey`, `fieldMapping`, view definitions. Check the control's reference for what each prop does and whether it is read live or only at mount.
2. **Slots and parts.** Start from what the control already draws, in this order:
   - **Draw the default with changed props.** Everything is reached through its widget's namespace: adapters as `Widget.Part.Sub` (`DatasetControl.Header.Start`), plain UI as the same path with `.Ui` after the widget (`DatasetControl.Ui.Header.Start`), modules under their host (`Grid.Grouping.Ui.Toggle`). A slot `onRender<X>` on part `P` defaults to the leaf `Widget.Ui.P.X`, which takes exactly the slot's props: `onRenderButton: props => <DatasetControl.Ui.Pagination.Button {...props} title='Next' />`, `onRender: props => <Ribbon.Ui.CommandBar.Commands {...props} align='end' />`. Box slots (`<div {...props} />`) have no leaf; write the element. Type a part with `React.ComponentProps<typeof DatasetControl.Ui.Pagination.Button>`; part-level types are not exported. The grid's `columnControl.onRender(props, defaultRender)` is the one slot handed its default as an argument. A field control (all but `TwoOptions`) takes `onOverrideComponentProps` to change the props of the Fluent component it draws.
   - **Wrap the default**, or return `null` to leave the piece out.
   - **Replace the slot** with your own component, drawn from the render props alone. A slot that needs React hooks returns a component of yours.
   - **Build a new piece from the control's parts.** Each widget is a namespace of the adapters it is drawn from: a new grid cell is `Grid.Cell.Root > Loading > Control > your content`, so it keeps the row's theme, selection and focus. Never draw a cell, header or pin from raw markup or AG Grid params.
3. **Hooks.** Change one decision a control makes, such as what opening a record does or which rows are locked: `runtime.hooks.<thing>.add(hook, priority?)` inside `onSetup`. `add` returns the remover. Built-in hooks run below 0, so yours at the default priority has the last word.
4. **Modules.** A feature you add to a control's `modules` list: the built-in ones are `create…Module()` factories; one of your own is an object with a `name` and `onLoad`, typed by augmenting the control's module map (`IGridModuleMap`, …) with `declare module '@talxis/frontend'`.
5. **Parts of your own.** A component placed among a control's parts (inside `DatasetControl`, beside the ribbon) that reads the control with `useDatasetControl()`, `useDataProvider()` and the like.
6. **A runtime of your own.** Only when nothing above fits: `RuntimeHost` + a `Runtime` subclass.

## Rules that prevent most bugs

- Wrap the app once in `App`: `ReactDOM.render(<App><MyPage /></App>, root)`; in a PCF the entry renders it. It provides the PCF context, state store, theme and strings and loads Fluent's icons. Do not hand-assemble `PcfContextProvider`, `StateProvider`, `AppThemeProvider` and `LabelsProvider` for the root, and do not call `initializeIcons()` yourself. Set the culture, language, theme and store through `App`'s props; a single provider is only for one part of a page.
- `DatasetControl` gets its provider from `onLoad`, which runs on every load. Build the provider inside `onLoad` over data kept outside the component; never in render.
- Format and parse every value with the context's formatting, never your own: `usePcfContext().formatting.formatCurrency(n, 2)`, `formatDateShort(date)`, `formatPercent(fraction)`, `parser.parseNumber(text, { dataType })`, or `record.getFormattedValue(column)`. No `Intl`, `toLocaleString`, `toFixed` or hard-coded `$` (`client-libraries.md`).
- `record.getValue()` returns option set (choice) and two-option values as strings: compare with `Number(record.getValue('stage')) === 3`.
- `useGridModule(name)` and the other module accessors throw when that module is not loaded; check the control's `modules` list rather than writing `?.`.
- Modules, `onSetup` and most structural props are read at mount. To change them, remount the control (a `key`), as the references say for each prop.
- The data types `IRecord`, `IColumn`, `IDataProvider`, `IRawRecord` and `DataTypes` import from `@talxis/frontend/data`, never from the root `@talxis/frontend`, which does not export them: `import type { IRecord } from '@talxis/frontend/data'`.
- Columns are `IColumn` from `@talxis/frontend/data`: `name`, `displayName`, `dataType` (`DataTypes.*`), `isPrimary`, `isHidden`, `visualSizeFactor` (width), `metadata` (such as `OptionSet` with `Value`, `Label`, `Color`).
- `isPrimary` draws the column as a link that opens the record. Set it only when a click opens something: a `Form` in a `Panel` through `grid.hooks.openRecord`, or a host's record form. Without one, no column is primary, and quick find reads `QuickFindColumns`.
- `Map.Leaflet` needs `leaflet/dist/leaflet.css` imported once, and a `fieldMapping` naming the latitude and longitude columns.
- Use Fluent UI v8 (`@fluentui/react`) for UI of your own beside the controls, styled from `useTheme()` with `mergeStyleSets`; no hex colours, no other UI kit. Fluent v9 (`@fluentui/react-components`) is only for the app's navigation, its `NavDrawer` (`fluent-ui.md`).
- Words mean one thing: a *module* is an optional feature in `modules`; a *slot* is an `onRender…` function in `components`; a *hook* is a function added to a `hooks.<thing>` point (React hooks are `use…`); a *part* is a named piece of a control: its adapter, which you can place or compose, its plain `Ui` and, optionally, the object its runtime builds for it (`control.ribbon`, there from `onSetup` on); a *child control* is a control drawn inside another, by key on its `controls` (`grid` in a `DatasetControl`), reached through its own `onSetup`; a *service* is something that reaches a runtime after it is built, or that a module provides, by key on its `services` (what a runtime builds or is given is a typed getter on it: `grid.columns`, `control.store`); a *runtime* is a control's state and logic.

## Reference files

| File | Covers | Levels |
|---|---|---|
| `levels/react-app.md` | Level 1: what a React app has and lacks, the path, pitfalls | 1 |
| `levels/code-app.md` | Level 2: a code app as a React app, data through a provider of your own | 2 |
| `levels/pcf.md` | Level 3: which entry, the bindings each kind declares and how they are wired, what the host adds, the path, pitfalls | 3 |
| `levels/client-script.md` | Level 4: configuring a shipped PCF, what a script can do, its extension points and shape, the checks, an old setup | 4 |
| `references/setup.md` | Install, peer dependencies, CSS, `App` and the providers it is made of | 1–3 |
| `references/extension-model.md` | Props → slots → hooks → modules → services → parts → events → runtimes, with a worked example of each | 1–3 |
| `references/client-libraries.md` | The data layer `@talxis/client-libraries`: what it holds, formatting and parsing values in the user's culture (`usePcfContext().formatting`), `DataTypes`, other exports | 1–3 |
| `references/data-providers.md` | `IDataProvider`, `MemoryDataProvider`, data types, records, saving, events, a provider of your own | 1–3; 4 its events and interceptors |
| `references/dataset-control.md` | `DatasetControl`: `onLoad`, views, parts and layout, personal views, state, every slot | 1–3 |
| `references/grid.md` | `Grid`, `Grid.ClientSide`, `Grid.ServerSide`: props, modules, editing and saving, hooks, runtime getters and services, slots, modules of your own | 1–3; 4 its hooks |
| `references/task-grid.md` | `TaskGrid`, `TaskGrid.DatasetControl`, task stores and backends, task modules | 1–3 |
| `references/gantt.md` | `TaskGantt` and its modules: links, markers, non-working days, dragging, tooltips | 1–3 |
| `references/checklist.md` | `Checklist` | 1–3 |
| `references/form.md` | `Form`, `Form.Xrm`, field controls, validation, saving | 1–3; 4 `Form.Xrm.Root` |
| `references/map.md` | `Map`, `Map.Leaflet`, `Map.GoogleMaps`: pins, popups, viewport, slots, a map library of your own | 1–3 |
| `references/ribbon.md` | `Ribbon`, commands, `hooks.commands` | 1–3 |
| `references/runtime.md` | `RuntimeHost`, `Runtime`, `RuntimeLifecycle`, parts, notifications, a control of your own | 1–3 |
| `references/fluent-ui.md` | The app around the controls in Fluent UI v8: an app shell, filling the window, which component for which need, Fluent's design rules | 1–3 |
| `references/theming.md` | Themes, the theme builder, colour helpers | 1–3 |
| `references/localization.md` | Labels, languages, your own wording | 1–3 |
| `references/pcf.md` | Power Apps PCF controls: manifest properties, `PcfApp`, `PcfReactEntry` and iframes, the bound dataset, virtual dataset and form entries, resx, state, pitfalls | 3; 4 `PcfXrmFormEntry` |
| `references/dataset-pcf.md` | Setting up and scripting the shipped PCFs, with nothing compiled: Grid, VirtualDataset and the Portal's View; bindings per host, views, columns, translations, the config script, recipes, troubleshooting | 4; 3 for a dataset entry's script |
| `references/migration.md` | Upgrading 1.x code: the workflow, changes a typecheck misses, deep imports, and per-area rename tables and recipes in `references/migration/`; `references/migration/dataset-pcf.md` moves the old PCFs' forms, views and scripts | 1, 3; 4 `migration/dataset-pcf.md` |
| `references/state-and-layout.md` | PCF context, state persistence, compact layout, Fluent v8/v9, `IsolatedFrame` | 1–3 |

Live, editable demos of most of this are in the library's Storybook.
