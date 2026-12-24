# `@talxis/frontend`: start here

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file picks the control, the project setup and the file to read next.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

`@talxis/frontend` is a React library of finished controls for business apps, drawn in Fluent UI v8: lists that load, sort, filter, edit and save records, record forms, project plans with a Gantt chart, checklists, maps and command bars. It runs in a React app, in a Power Apps code app and in a PCF control. Until version 2 it was called `@talxis/base-controls`. You build an app by putting its controls together and changing them through their extension points; you do not write a grid, a form or a task tree of your own.

## 1. Where does the code run?

| The task | Signs | Read first |
|---|---|---|
| A web app: a React app, a Power Apps code app, or an HTML page inside a model-driven app | `vite.config`, `power.config.json`, an empty folder | `talxis-frontend-app.md` |
| A PCF control you compile | `ControlManifest.Input.xml`, `pcfconfig.json` | `talxis-frontend-pcf.md`; over a view's records also `talxis-frontend-pcf-dataset.md` |
| Setting up the ready-made Grid, VirtualDataset or Portal View control on a form or view, with nothing to compile | `talxis_TALXIS.PCF.Grid` in FormXml or a view's layout, `onDatasetControlInitialized` in a script | `talxis-frontend-packaged-pcf.md`, then `talxis-frontend-packaged-pcf-script.md`. Skip the rest of this file |
| Code or a form written for the old package | imports from `@talxis/base-controls`, `XrmForm`, `CheckList`, a script taking `{ dataset }` | `talxis-frontend-upgrade.md` |

## 2. What to build it with

Use the library's control wherever one fits, also inside panels and dialogs of your own.

| The user needs | Use | Read |
|---|---|---|
| A list or table of records, however short: search, sort, filter, paging, edit in the row, totals, groups | `DatasetControl` with `Grid.ClientSide` or `Grid.ServerSide` | `talxis-frontend-dataset-control.md`, `talxis-frontend-grid.md` |
| Several named views, users' own views, choosing columns | `DatasetControl.ViewSwitcher`, the user queries module, `DatasetControl.EditColumns` | `talxis-frontend-views.md` |
| One record to look at, create or edit, on a page or in a side panel | `Form` | `talxis-frontend-form.md` |
| One value outside a form: a date filter, an amount | the field controls `TextField`, `Decimal`, `DateTime`, `OptionSet`, `Lookup`, … | `talxis-frontend-fields.md` |
| Things to tick off | `Checklist` | `talxis-frontend-checklist.md` |
| Tasks under tasks, a schedule, a timeline | `TaskGrid`, with `TaskGantt` beside it | `talxis-frontend-task-grid.md`, `talxis-frontend-gantt.md` |
| Places | `Map.Leaflet` or `Map.GoogleMaps` | `talxis-frontend-map.md` |
| Buttons that act on records | `DatasetControl.Ribbon`, `Form.Ribbon`, `Ribbon` | `talxis-frontend-ribbon.md` |
| Sums, counts and averages of a list | the grid's totals row and groups, which follow the search and filters; not tiles computed beside the list | `talxis-frontend-grid.md` |
| Something the library does not have: a board, a day planner, a chart over records | your own component inside a `DatasetControl`, or your own runtime | `talxis-frontend-own-control.md` |
| Navigation, header, page layout, empty pages | Fluent UI, by the library's design rules | `talxis-frontend-design.md` |

Every one of these gets its records from a **provider**. Read `talxis-frontend-data.md` before the first list or form: most mistakes are made in loading and saving.

## 3. How the pieces fit

```tsx
import ReactDOM from 'react-dom'
import { App, createEditingModule, DatasetControl, Grid } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, MemoryDataProvider } from '@talxis/frontend/data'
import type { IColumn } from '@talxis/frontend/data'

const ORDERS = [
    { orderid: 'o1', customer: 'Contoso', amount: 4200, due: '2026-04-10' },
    { orderid: 'o2', customer: 'Fabrikam', amount: 1850, due: '2026-04-17' },
]

const COLUMNS: IColumn[] = [
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
]

//runs on every load: a new provider over rows kept outside
const loadOrders = async () => ({
    provider: new MemoryDataProvider({
        dataSource: ORDERS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'customer', LogicalName: 'order', QuickFindColumns: ['customer'] },
    }),
})

const GRID_MODULES = [createEditingModule()]

const Orders = () => <DatasetControl.Root onLoad={loadOrders} height='400px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide modules={GRID_MODULES} />
    </DatasetControl.Body>
</DatasetControl.Root>

ReactDOM.render(<App><Orders /></App>, document.getElementById('root'))
```

| Piece | What it is |
|---|---|
| `App` | The root, once. Gives every control its culture, theme, wording and state store |
| Provider | Holds the records and columns, and loads, filters and saves them. From `@talxis/frontend/data` |
| `DatasetControl` | Loads the provider, and shows loading, errors and the parts around the records |
| `Grid`, `Map`, `Checklist`, your own component | Draws the same provider in the body |
| Module | An optional feature in a control's `modules`, made by a `create…Module()` function |
| Runtime | The control's state and methods. You get it in `onSetup`, or inside it from a hook such as `useDatasetControl()` |
| Slot, hook | Ways to change a control: an `onRender…` in `components`, a function added to `runtime.hooks.<thing>` |

## 4. Rules that prevent most bugs

- Use only the props, slots, hooks and modules these files show, and typecheck: the types catch a wrong name or shape. Look into `node_modules/@talxis` only when the files and the typecheck leave a question open.
- Import `IRecord`, `IColumn`, `IDataProvider`, `DataTypes` and the providers from `@talxis/frontend/data`; the root does not export them. Do not install `@talxis/client-libraries` yourself.
- Create the provider inside `onLoad`, over rows kept outside the component. Never in render.
- A date without a time needs `metadata: { Behavior: DateTimeBehavior.DateOnly }` on its column, or it shows the day before in some time zones.
- Show and read every date, amount and number with `usePcfContext().formatting` or `record.getFormattedValue(name)`; no `Intl`, `toLocaleString`, `toFixed` or `$` of your own (`talxis-frontend-records.md`, "Formatting").
- A choice's value comes back as text: compare `Number(record.getValue('status')) === 3`.
- `modules`, `onSetup` and most other props are read once, at mount. Keep them outside the component or in `useMemo`, and remount with a new `key` to change them.
- Set `isPrimary` on a column only when a click on it opens something; it draws the value as a link.
- A control with `height='100%'` needs a height on every box above it (`talxis-frontend-design.md`, "Fill the window").
- Colours come from `useTheme()`, styles from `mergeStyleSets`. No hex colours (an option's `Color` is data and takes one), no CSS files, no second UI kit.
- Report a refused save from the provider; never catch it and carry on (`talxis-frontend-data.md`).

## 5. Changing a control, cheapest first

1. A **prop** or a label.
2. A **slot**: draw the default with changed props, wrap it, or replace it.
3. A **hook**: change one decision, such as which cells are locked or what opening a record does.
4. A **module**: add a ready-made feature, or write one.
5. A **component of your own** among the control's parts, reading it with `useDatasetControl()` and `useDataProvider()`.
6. A **control of your own**.

How each works, with an example: `talxis-frontend-extending.md`. For the grid's cells and rows: `talxis-frontend-grid-customize.md`.

## All files

| File | Holds |
|---|---|
| `talxis-frontend-app.md` | Packages, React version, `App`, code apps, the context: culture, dialogs |
| `talxis-frontend-design.md` | App shell, page layout, filling the window, Fluent UI rules, narrow screens |
| `talxis-frontend-data.md` | Providers: memory, your own API, FetchXML; saving and refused saves |
| `talxis-frontend-records.md` | Columns, data types and their values, records, validation, events, formatting |
| `talxis-frontend-dataset-control.md` | The list around a grid or map |
| `talxis-frontend-views.md` | View switcher, personal views, Edit columns |
| `talxis-frontend-grid.md` | The grid: editing, selection, grouping, totals, clipboard, licence |
| `talxis-frontend-grid-customize.md` | Cells, rows, colours, row buttons, locks, grid modules of your own |
| `talxis-frontend-checklist.md` | Checklist |
| `talxis-frontend-task-grid.md` | Task tree |
| `talxis-frontend-task-stores.md` | Where tasks are kept: memory, Dataverse, your own API |
| `talxis-frontend-gantt.md` | Gantt chart |
| `talxis-frontend-map.md` | Maps |
| `talxis-frontend-form.md` | Record forms |
| `talxis-frontend-fields.md` | Field controls on their own, a field control of yours |
| `talxis-frontend-formxml.md` | Forms laid out by a Dataverse FormXml |
| `talxis-frontend-ribbon.md` | Command bars |
| `talxis-frontend-theming.md` | Brand colours, dark mode, status colours |
| `talxis-frontend-state.md` | Coming back to the list as the user left it |
| `talxis-frontend-localization.md` | Another language, your own wording |
| `talxis-frontend-label-keys.md` | Every label key with its English text |
| `talxis-frontend-extending.md` | Slots, hooks, services, modules, events |
| `talxis-frontend-own-control.md` | A control the library lacks; its building blocks |
| `talxis-frontend-isolated-frame.md` | Content in an iframe, away from the page's CSS |
| `talxis-frontend-pcf.md` | Building a PCF control |
| `talxis-frontend-pcf-dataset.md` | A PCF over a view or over views you define |
| `talxis-frontend-packaged-pcf.md` | Settings of the ready-made Grid, VirtualDataset and Portal View |
| `talxis-frontend-packaged-pcf-script.md` | Their script |
| `talxis-frontend-upgrade.md` | From `@talxis/base-controls` 1.x: start here |
| `talxis-frontend-upgrade-core.md` | …context, theme, labels, field controls |
| `talxis-frontend-upgrade-dataset.md` | …lists, grid, checklist, map |
| `talxis-frontend-upgrade-form.md` | …forms |
| `talxis-frontend-upgrade-task-grid.md` | …task grid and Gantt |
| `talxis-frontend-upgrade-packaged-pcf.md` | …settings and scripts of the ready-made controls |
