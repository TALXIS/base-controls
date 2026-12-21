# Upgrading from 1.x

Moves a project from `@talxis/base-controls` 1.x (`1.YYMM.N`, or the unversioned `0.0.x` builds) to 2.x. 2.x is a
rewrite: most imports change, and the big controls are composed from parts and modules instead of one component with
many props. Work through the steps in order; the sections after them are the lookup tables and recipes the steps use.

## Workflow

1. **Find your level** (the skill's "Find your level"); a project can have several. Levels 1 and 3 change code and
   follow every step below; level 3 also moves the PCF's startup to an entry (`levels/pcf.md`, "Coming from 1.x"). A
   code app (level 2) has no 1.x code. Level 4, a shipped PCF's bindings and web resource scripts, imports nothing:
   skip the steps below and follow [`migration/dataset-pcf.md`](migration/dataset-pcf.md).
2. **Check the starting point.** Read the project's `package.json`: the `@talxis/base-controls` version, and whether it
   also depends on `@talxis/client-libraries` directly. Make sure the work is on its own branch with a clean tree, so
   the user can review the diff.
3. **Upgrade the packages.**
   - `npm install @talxis/base-controls@<2.x version the user names, else beta>`. The peers are unchanged: React
     16.8/17, `@fluentui/react` up to `8.121.5`.
   - Remove a direct `@talxis/client-libraries` dependency: 2.x carries its own copy, and a second one breaks
     `instanceof` checks and shared caches. Its imports move to `@talxis/base-controls/data`.
   - Run `npx base-controls-agent` to refresh this skill to the installed version.
4. **Inventory the imports.** Search the project, not `node_modules`, for `from '@talxis/base-controls`, including every
   subpath, and for `from '@talxis/client-libraries`. List each name with its file. This list is the work queue.
5. **Fix the import paths.** 2.x resolves only `@talxis/base-controls` and `@talxis/base-controls/data`; every other
   subpath (`/components/...`, `/utils/...`, `/hooks`, `/dist/...`, `/gantt`) fails. Use [Deep imports](#deep-imports).
6. **Map every name.** Look each one up in the rename tables below and apply the row's *Do*. Rows that say
   *see Recipe* need code changes, not renames: apply the recipe, then read the reference file it names for options
   the recipe does not show.
7. **Typecheck until clean.** Run the project's `tsc --noEmit` (or `npm run build` for a PCF). Fix errors in import
   order: an unresolved import hides the errors behind it. Never silence an error with `any` or `@ts-ignore`; when a
   1.x feature has no 2.x equivalent, leave the code with a `TODO(base-controls 2)` comment and report it.
8. **Report.** Tell the user what changed per file, what has no 2.x equivalent, and what to check by hand in the
   running app: labels and translations, theme colours, saved views and user queries, and anything a recipe flags.

## Changes a typecheck does not catch

List each one that applies in the report, so the user checks it in the running app.

| Change | Applies when | Details |
|---|---|---|
| Labels no longer follow the user's language by themselves: without a label set the controls show English | Always | Pass `CZECH_LABELS` (or another set) to `App`/`PcfApp`, or give the PCF resx entries; `core.md` Recipe 5 |
| The theme's primary colour comes from a different host token, so brand colours can shift slightly | A PCF themed from the host | `core.md` Recipe 2 |
| `onError` receives `(message, details)`, the other way round | The form or the task grid handles errors | `form.md`, `task-grid.md` |
| Deleting a task always deletes its subtree; only `canDeleteTask` can refuse | The task grid deletes tasks | `task-grid.md` |
| Saved user queries keep their columns, sorting and filters, but not their flat-list flag | The task grid has user queries | `task-grid.md` Recipe 5 |
| `DatasetControl.Ribbon` does not load the host's ribbon commands | A PCF relied on the host's subgrid commands | `dataset.md` Recipe 3 |

## Rules

- 2.x behaviour is what the reference files describe; do not port a 1.x workaround that 2.x makes unnecessary.
- Keep the user's own UI; migrate only the code that touches the library.
- Do not upgrade React, Fluent UI or the PCF tooling as part of this.

## Area guides

Each file has a rename table for every 1.x export of its area (most used first), then recipes with 1.x and 2.x code
side by side. Read only the files for the areas the project imports from.

| File | 1.x area |
|---|---|
| [`migration/core.md`](migration/core.md) | PCF bootstrap (`PcfContextProvider`, `ThemeWrapper`, `usePcfContext`), `useControlTheme` and theming, labels and localisation, state, utilities, dataset adapters |
| [`migration/fields.md`](migration/fields.md) | Field controls: `TextField`, `Lookup`, `DateTime`, `Decimal`, `Duration`, `TwoOptions`, `OptionSet`, `MultiSelectOptionSet`, `NestedControlRenderer` |
| [`migration/dataset.md`](migration/dataset.md) | `DatasetControl`, `Grid` and its cells, `Ribbon`, `Notifications`, Edit columns, `CheckList`, `Map` |
| [`migration/dataset-pcf.md`](migration/dataset-pcf.md) | Not code (level 4): forms, views and web resource scripts set up for the shipped Grid, VirtualDataset and Portal View PCFs |
| [`migration/form.md`](migration/form.md) | `Form`, `XrmForm`, `PcfXrmFormAdapter`, form strategies, `IFormApi`, `useField` |
| [`migration/task-grid.md`](migration/task-grid.md) | `TaskGrid`, task descriptors and strategies, task modules, the Gantt |

A name in none of them was not part of 1.x's public API: import it from `@talxis/base-controls` and let the typecheck
say whether it still exists.

## Deep imports

2.x resolves only `@talxis/base-controls` and `@talxis/base-controls/data`. Replace each path below; for a path not
listed, import the same names from `@talxis/base-controls` and look them up in the area's rename table.

| 1.x path | 2.x | Area |
|---|---|---|
| `@talxis/base-controls/utils` (`PcfContextProvider`, `usePcfContext`) | `@talxis/base-controls`: `PcfApp`, `usePcfContext` | [`core`](migration/core.md) |
| `@talxis/base-controls/utils/adapters/pcf-context/PcfContextProvider` | `@talxis/base-controls`: `PcfApp` | [`core`](migration/core.md) |
| `@talxis/base-controls/utils/adapters/pcf-context/factory/PcfContextFactory` | `@talxis/base-controls`: `PcfHostContextProvider` / `createPcfContext` | [`core`](migration/core.md) |
| `@talxis/base-controls/utils/dataset-control` (`DatasetControl`, `IDatasetControl`) | Class removed: `DatasetControl.Root` builds the runtime; `IDatasetControl` type from `@talxis/base-controls`, reached in `onSetup`/`onLoad`/`useDatasetControl()`. `getDataset()` → `control.provider`, `requestRemount()` → `control.reload()`, `editColumns` → `control.editColumns`, `setInterceptor('onInitialize')` → async `onLoad` or a module | [`dataset`](migration/dataset.md) |
| `@talxis/base-controls/hooks` (`useControlTheme`) | `@talxis/base-controls`: `useTheme` | [`core`](migration/core.md) |
| `@talxis/base-controls/components` (`DatasetControl`, `Grid`) | `@talxis/base-controls` | [`dataset`](migration/dataset.md) |
| `@talxis/base-controls/legacy/react-components` (`ICommandBarItemProps`) | `IRibbonCommand` (ribbon `onLoad`) or `IUiCommand` (slots, hooks) from `@talxis/base-controls`; for your own Fluent bar `ICommandBarItemProps` from `@fluentui/react` (`toCommandBarItem` converts) | [`dataset`](migration/dataset.md) |
| `@talxis/base-controls/dist/utils` (`PcfContextProvider`, `useControlThemeGenerator`) | `@talxis/base-controls`: `PcfApp`, `useThemeBuilder` | [`core`](migration/core.md) |
| `@talxis/base-controls/dist/utils/dataset-control` (`DatasetControl`, `IDatasetControl`) | Class removed: `DatasetControl.Root` builds the runtime; `IDatasetControl` type from `@talxis/base-controls`, reached in `onSetup`/`onLoad`/`useDatasetControl()`. `getDataset()` → `control.provider`, `requestRemount()` → `control.reload()`, `editColumns` → `control.editColumns`, `setInterceptor('onInitialize')` → async `onLoad` or a module | [`dataset`](migration/dataset.md) |
| `@talxis/base-controls/dist/utils/adapters/pcf-context` (`PcfContextProvider`) | `@talxis/base-controls`: `PcfApp` | [`core`](migration/core.md) |
| `@talxis/base-controls/dist/utils/adapters/xrm` (`XrmFactory`) | `@talxis/base-controls`: `installXrm` | [`core`](migration/core.md) |
| `@talxis/base-controls/dist/utils/theme/hooks/useControlTheme` | `@talxis/base-controls`: `useTheme` | [`core`](migration/core.md) |
| `@talxis/base-controls/dist/hooks` (`useControlTheme`) | `@talxis/base-controls`: `useTheme` | [`core`](migration/core.md) |
| `@talxis/base-controls/dist/components/TextField` (`TextField`) | `@talxis/base-controls`: `TextField` | [`fields`](migration/fields.md) |
| `@talxis/base-controls/dist/components/NestedControlRenderer` (`NestedControlRenderer`) | `@talxis/base-controls`: `NestedControlRenderer` | [`fields`](migration/fields.md) |
| `@talxis/base-controls/dist/components` (`DatasetControl`, `XrmForm`, `PcfXrmFormAdapter`) | `@talxis/base-controls`: `DatasetControl` (namespace, see `migration/dataset.md`); `XrmForm` → `Form.Xrm.Root`, `PcfXrmFormAdapter` → `PcfXrmFormEntry` (see `migration/form.md`) | [`dataset`](migration/dataset.md) |
| `@talxis/base-controls/components/Map` (`Map`, `IMapProvider`, `IMapProviderProps`, `createGoogleMapsProvider`) | `Map` from `@talxis/base-controls`; the rest removed (rows above, Recipe 7) | [`dataset`](migration/dataset.md) |
| `@talxis/base-controls/dist/components/Grid/cells/cell/Cell` (`Cell`, `ICellProps`) | `Grid.Cell.*`, `IGridCellParams`, `IGridCellRendererComponents`, `useGridCell`, `useGridField` from `@talxis/base-controls` (Recipe 5) | [`dataset`](migration/dataset.md) |
| `@talxis/base-controls/components/DatasetControl/interfaces` (`IComponentProps`, `IHeaderProps`, `IRibbonQuickFindWrapperProps`) | `IDatasetControlComponents` from `@talxis/base-controls`; the others removed (Recipe 3) | [`dataset`](migration/dataset.md) |
| `@talxis/base-controls/components/Ribbon/interfaces` (`IRibbonComponentProps`) | `IRibbonComponents` from `@talxis/base-controls` (`commandBar.onRender({ className, commands: IUiCommand[], align })`) | [`dataset`](migration/dataset.md) |
| `@talxis/base-controls/dist/components/DatasetControl/EditColumns/EditColumns` (`EditColumns`, `IEditColumnsRef`) | `DatasetControl.EditColumns` part; `IEditColumns` via `control.editColumns` (Recipe 8) | [`dataset`](migration/dataset.md) |
| `@talxis/base-controls/dist/components/DatasetControl/EditColumns/components` (`components`, `IOptionCommandBarProps`, `ISortableItemCommandBarProps`) | `DatasetControl.Ui.EditColumns.*` leaves and `React.ComponentProps<typeof DatasetControl.EditColumns>['components']`; commands via `control.editColumns.hooks.commands` / `.columnCommands` (Recipe 8) | [`dataset`](migration/dataset.md) |
| `@talxis/base-controls/components/Form` | `@talxis/base-controls`; strategies have no replacement import (Recipes 1–3) | [`form`](migration/form.md) |
| `@talxis/base-controls/components/Form/components/adapters/control` (`ControlComponents`) | `@talxis/base-controls`: `Form.Control.Renderer` | [`form`](migration/form.md) |
| `@talxis/base-controls/components/Form/components/ui` (`TabComponents`) | `@talxis/base-controls`: `Form.Ui.Tabs.Pivot` | [`form`](migration/form.md) |
| `@talxis/base-controls/dist/components/Form/components/ui` (`Skeleton`) | `@talxis/base-controls`: `Form.Ui.Skeleton` | [`form`](migration/form.md) |
| `@talxis/base-controls/gantt` | `@talxis/base-controls`, same names; `TaskTooltip` → `TaskGantt.TaskTooltip` | [`task-grid`](migration/task-grid.md) |
| `@talxis/base-controls/dist/components/TaskGrid/providers` | `@talxis/base-controls`: `ITaskDataProvider`, `IDeleteTasksResult`, `ITaskCreateParameters` (for `ICreateTaskParameters`), `ITaskMoveParameters` (for `IMoveTaskParameters`), `IOpenTasksResult` (for `IOpenDatasetItemsResult`), `ITaskStore` (for `ITaskDataProviderStrategy`); `ISavedQuery`, `ISavedQueryStrategy` → `IDatasetControlView` / `getViews`+`getView` (Recipe 1); `IDeletedUserQueriesResult` removed | [`task-grid`](migration/task-grid.md) |
| `@talxis/base-controls/dist/components/TaskGrid/extensions/dataverse` | `@talxis/base-controls`: `DataverseTaskStore` + `IDataverseTaskStoreParameters` (for `DataverseTaskGridDescriptor`, `IDataverseTaskGridDescriptorParams`, Recipe 2), `IDataverseHostRecord` (for `IEntityRecordReference`); `DataverseGridCustomizerStrategy` → Recipe 6 | [`task-grid`](migration/task-grid.md) |
| `@talxis/base-controls/dist/components/TaskGrid/extensions/providers/project` | `@talxis/base-controls`: `createProjectModule`, `IProjectStore`, `createDataverseProjectModule` | [`task-grid`](migration/task-grid.md) |
| `@talxis/base-controls/dist/components/TaskGrid/components/grid/grid-customizer/GridCustomizer` | `@talxis/base-controls`: `IGrid`, `IGridColDef` (for `ColDef`); `IGridCustomizer`, `IGridCustomizerStrategy` → Recipe 6 | [`task-grid`](migration/task-grid.md) |
| `@talxis/base-controls/dist/components/TaskGrid/components/grid/grid-customizer` | Recipe 6 | [`task-grid`](migration/task-grid.md) |
| `@talxis/base-controls/dist/components/TaskGrid/components/grid` | `@talxis/base-controls`: `IGrid` (Recipe 6) | [`task-grid`](migration/task-grid.md) |
| `@talxis/base-controls/dist/components/TaskGrid/providers/task/record-tree` | `@talxis/base-controls`: `IRecordTree` | [`task-grid`](migration/task-grid.md) |
| `@talxis/base-controls/dist/components/TaskGrid` | `@talxis/base-controls`; `IExtensions` → `modules` props | [`task-grid`](migration/task-grid.md) |
| `@talxis/base-controls/dist/components/TaskGrid/extensions/gantt` | `@talxis/base-controls`: `TaskGantt` (for `GanttExtension`, `gantt.md`) | [`task-grid`](migration/task-grid.md) |
| `@talxis/base-controls/dist/components/TaskGrid/components/grid/cell-renderers/lookup-many/LookupManyCellRenderer` | none: the lookup-many module draws its cell (`TaskGrid.LookupMany.Cell`) | [`task-grid`](migration/task-grid.md) |
| `@talxis/base-controls/dist/components/TaskGrid/labels` | `@talxis/base-controls`: `TASK_GRID_LABELS` (Recipe 8) | [`task-grid`](migration/task-grid.md) |
