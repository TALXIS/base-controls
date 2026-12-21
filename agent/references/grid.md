# Grid

`Grid` draws the records of the surrounding `DatasetControl`'s provider as AG Grid rows, each value drawn and edited by the control for its data type. Every feature beyond showing rows is a **module** in `modules`; your code changes what the grid decides through **hooks** on the objects the grid exposes as getters (`grid.columns`, `grid.cells`, …) and on its modules. Use `Grid.ClientSide` by default, `Grid.ServerSide` for big grouped data.

## Imports

All from `@talxis/base-controls` unless noted.

- Components: `Grid` (the namespace; `Grid.Root` is the grid without a row model), `Grid.ClientSide`, `Grid.ServerSide`, `Grid.Editing.Cell`, `Grid.ValueRenderer`, `Grid.Ui.ValueRenderer.OptionSet`, module cells (see Parts).
- Module factories: `createClientSideRowModelModule`, `createServerSideRowModelModule`, `createEditingModule`, `createRowSelectionModule`, `createCellRangeSelectionModule`, `createClipboardModule`, `createSortingModule`, `createFilteringModule`, `createGroupingModule`, `createAggregationModule`, `createLicenseModule`.
- React hooks: `useGrid`, `useGridService`, `useGridServices`, `useGridModule`, `useGridCell`, `useGridField`, `useGridColumnHeader`.
- Constants: `HOOK_PRIORITY`, `GRID_MODULE_PRIORITY`, `RECORD_SAVE_COLUMN_KEY`, `RECORD_LOCK_COLUMN_KEY`, `LOCKED_RECORD_ROW_CLASS`, `SELECTION_COLUMN_KEY`, `GROUP_EXPANSION_COLUMN_KEY`, `DEFAULT_COLUMN_WIDTH` (200).
- Helpers: `getColumnContext(colDef)`, `listenToGridApi(gridApi, listeners) => remove` (safe after AG Grid is destroyed).
- Types: `IGridProps`, `IGrid`, `IGridModule`, `IGridModuleMap`, `IGridServiceMap`, `IGridColDef`, `GridMouseEventSuppressor`, `IGridColumnContext`, `IGridCellParams`, every `I…Components` and hook type named below.
- Labels: `GRID_LABELS`, `GRID_SORTING_LABELS`, `GRID_FILTERING_LABELS`, `FILTER_OPERATORS_LABELS`, `GRID_GROUPING_LABELS`, `GRID_AGGREGATION_LABELS` (+ `…_CS` etc.).
- `@talxis/base-controls/data`: `MemoryDataProvider`, `IColumn`, `IRecord`, `DataTypes`, `Operators`, `Type`. `ag-grid-community`/`ag-grid-enterprise` (36.2.0, as shipped): only AG Grid modules for `agGridModules` and types such as `ColDef`, `GridApi`.

## Minimal usage

```tsx
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import {
    Grid, App, createEditingModule, createFilteringModule, createSortingModule, DatasetControl, IDatasetControlStore,
} from '@talxis/base-controls';
import { DataTypes, IColumn, IRecord, IRecordSaveOperationResult, MemoryDataProvider } from '@talxis/base-controls/data';

//kept outside onLoad so saved values survive a reload
const deals = [
    { dealid: 'd1', name: 'Contoso renewal', stage: 1, value: 12000, closedate: '2026-12-20' },
    { dealid: 'd2', name: 'Fabrikam rollout', stage: 3, value: 31500, closedate: null },
];

const columns: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, visualSizeFactor: 220, metadata: { RequiredLevel: 2 } },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' }, { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
    ] } as any },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly },
];

class DealsProvider extends MemoryDataProvider {
    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        //call your API here; resolve { success: false, errors } to refuse
        return super.onRecordSave(record);
    }
}

const loadDeals = async (): Promise<IDatasetControlStore> => ({
    provider: new DealsProvider({ dataSource: deals, metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' }, columns }),
});

const Deals = () => <DatasetControl.Root onLoad={loadDeals} height='480px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon enableSave enableDiscard />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createEditingModule(), createSortingModule(), createFilteringModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>;

ReactDOM.render(<App><Deals /></App>, document.getElementById('root'));
```

## API

### Components and row models

| Component | Row model | Use when |
|---|---|---|
| `Grid.ClientSide` | Prepends `createClientSideRowModelModule()` to `modules` | Default. All rows of the provider's page at once; when grouped, every group's records are fetched after each load. |
| `Grid.ServerSide` | Prepends `createServerSideRowModelModule()` (**Enterprise**) | Grouping by a column with many values or into big groups: a group's records are fetched when it opens (loading row, then records or an error row). |
| `Grid.Root` | None: `modules` **must** contain one row model module | You build the module list yourself. Without one the mount fails: *"The grid needs a row model module…"*. |

Ungrouped, both show the provider's current page. A group fetches at most 5,000 records through its own child provider (`getParentDataProvider()` is set).

### Props (`IGridProps`; `IClientSideGridProps`/`IServerSideGridProps` make `modules` optional)

| Prop | Type | Default | Read | Notes |
|---|---|---|---|---|
| `modules` | `IGridModule[]` | required on `Grid.Root`; `[]` on the others | mount | Loaded by module `priority` on every mount. |
| `enableNavigation` | `boolean` | `true` | mount | Links for lookups, emails, phones, URLs and primary columns; double-click opens the record **only without the editing module**. |
| `enableOptionSetColors` | `boolean` | `false` | mount | Option set / multi-select / two options values whose options have a `Color` draw as coloured tags. |
| `enableZebra` | `boolean` | `true` | mount | Shades odd rows. |
| `rowHeight` | `number` | `42` | mount | Row and header height, px. |
| `maxVisibleRows` | `number` | `15` | live | Without a height, rows area grows to `maxVisibleRows × rowHeight`, then scrolls. |
| `height` | `string` (CSS length) | none | live | Ignored when the `DatasetControl` has a `height`: the grid then fills its body (`'100%'`). Minimum 220 px. |
| `className` | `string` | none | live | On the grid root element. |
| `components` | `IGridComponents` | defaults | live | Overlays and full-width rows; see Slots. |
| `stateKey` | `string` | none | mount | Keeps scroll row, focused cell and open groups (and modules' state). Scoped per view inside a `DatasetControl`; otherwise in the nearest store (`App`'s `stateStore` or a `StateProvider`). No key: nothing kept. |
| `onSetup` | `(grid: IGrid) => void` | none | each mount | New `IGrid` before modules load. Add hooks, subscribe, keep a ref. |
| `onLoad` | `(grid: IGrid) => void \| Promise<void>` | none | each mount | Awaited after modules load, before AG Grid is created. |
| `onReady` | `(grid: IGrid) => void` | none | each mount | Once per mount, AG Grid ready; `grid.services.get('gridApi')` and `get('gridRoot')` work here. |

"mount" = read once; to change it, remount with a new React `key` (new `IGrid`; scroll/focus/groups kept only with `stateKey`). Callbacks: the latest function is called.

### Mount order

`onSetup(grid)` → modules' `onLoad` by ascending `priority` (equal priority concurrently; a throw shows the error with *Try again*) → `onLoad` prop awaited → AG Grid created (`agGridInitialOptions`) → `gridApi` provided, rows drawn, `onDataLoaded` → status `ready`, `onReady(grid)` → `onDataLoaded` after each later load → unmount: `onDestroyed`, modules' `onDestroy` (reverse), `gridApi` observer cleanups while AG Grid still works.

### `IGrid`

Reach it from `onSetup`/`onLoad`/`onReady`, a module's `onLoad(grid)`, `datasetControl.controls.find('grid')`, or `useGrid()` inside the grid. Every mount is a new `IGrid`.

| Member | Signature / notes |
|---|---|
| `services` | Only what arrives after the grid is built (`gridApi`, `gridRoot`) and what modules provide. `get(key)` (throws if absent), `find(key)`, `has(key)`, `observe(key, effect) => stop` (`effect` runs now if present and on every later provide; a function it returns is its cleanup), `provide(key, service, { onDestroy? }) => remove`. |
| `columns`, `cells`, `rows`, `validation`, `fields`, `theme`, `settings`, `keyboard`, `viewport`, `state` | The grid's own objects, there from `onSetup` on (see below). |
| `provider`, `datasetControl`, `pcfContext`, `fluentTheme` | What the grid was given: the `DatasetControl`'s `IDataProvider`, the `IDatasetControl`, the PCF context, the Fluent `ITheme` it mounted with. |
| `modules` | `IServiceLocator<IGridModuleMap>`: `get(name)` throws, `find(name)`, `has`, `observe(name, effect)`. In a module's `onLoad` only modules of lower `priority` are found; use `observe`. |
| `events` | `onDataLoaded: () => void` — after every provider load, once the new columns/rows are in. |
| `hooks.surfaces` | `(surfaces: { key, onRender: () => JSX.Element \| null }[]) => void`: what modules draw inside the grid after the rows (built-in `'filterCallout'`). `getSurfaces()` returns them in order. |
| `hooks.openRecord` | `IHookPoint<(request: IGridOpenRecordRequest) => void>`; request `{ record, reference, columnName?, isHandled }`. Set `isHandled = true` to stop the provider's `openDatasetItem`. |
| `openRecord({ record, reference, columnName? })` | Opens like a link click: hooks, then provider. |
| `hooks.agGridInitialOptions` | `(result: { options }) => void`, run once when AG Grid is created. |
| `hooks.agGridOptions` | `(result: { options: ManagedGridOptions }) => void`, run when AG Grid is ready, after each load, and on `refreshAgGridOptions()`. |
| `refreshAgGridOptions()` | Re-runs option hooks; passes AG Grid only options whose value changed **by reference**. |
| `getLabels(set)` | Resolved labels of a label set. |
| `lifecycle` | `getStatus()` (`initializing \| rendering \| ready \| failed \| destroyed`), `getError()`, `isDestroyed()`, `remount()`, `waitUntil(promise)`, `events`: `onStatusChanged(status)`, `onDestroyed()`, `onRemountRequested()`. |
| `loading` | `show(message?) => hide`, `isLoading()`, `getMessage()` — spinner over the grid. |
| `execute(operation)` | Runs code under the loading, shows its failure. The grid draws no bar for its `notifications`: use the `DatasetControl`'s. |

### The grid's objects

| Getter | Type / members |
|---|---|
| `fields` | `get(record, columnName): IGridField` — `getValue()`, `getFormattedValue()`, `isValid(): IFieldValidationResult`, `getRecord()`, `getColumnName()`, `getColumn()`, `setValue(v): Promise<IRecordSaveOperationResult> \| null` (saves when auto-save is on, else `null`). |
| `cells` | `render({ columnNames?, recordIds? }?)`, `getCells()`, `getCell(record, columnName)` (on-screen only), `events.onFocusedCellChanged(record?, columnName?)`, `hooks.{control, theme, loading, commands, row}`. |
| `columns` | `hooks.definitions`, `events.{onCellDoubleClicked(record, columnName), onColumnsChanged(columns)}`, `headers` (below), `createUnboundColDef(colDef & { colId })`, `addMouseEventSuppressor(isSuppressed) => remove`, `getColumnDefinitions()`, `updateColumns(update)`. |
| `columns.headers` | `render()`, `hooks.{menuSections, adornments, theme}`, `getMenuSections(header)`, `getAdornments(header)`. |
| `rows` | `hooks.height`, `addRowClass(className, rule) => remove`, `refreshRowClasses(records)`, `isHighlighted(record)`, `setRowHeight(record, px)`, `events.{onRowClicked(record), onHighlightedRowsChanged()}`. |
| `validation` | `hooks.result`, `get({ record, columnName })`. |
| `theme` | `IGridTheme`: `hooks.agTheme`, `hooks.styles`, `getAgTheme()`, `getStyles()`. Read once at mount. |
| `state` | `IStateStore` under `stateKey`: `get<T>(key)`, `set<T>(key, value)`, `delete(key)`. |
| `settings` | `ISettings`: `isNavigationEnabled()`, `isZebraEnabled()`, `isOptionSetColorsEnabled()`, `getDefaultRowHeight()`, `getMaxVisibleRows()`, `getHeight()`. |
| `keyboard` | `onKeyDown(handler) => remove` (before AG Grid), `getKeyBeingPressed()`. |
| `viewport` | `getScrollTop()`, `setScrollTop(top)`, `getScrollElement()`, `getHeaderHeight()`. |

### Services (`IGridServiceMap`)

| Key | Type / members |
|---|---|
| `gridApi` | AG Grid `GridApi<IRecord>`; **deferred**: provided when AG Grid is ready, removed when destroyed. A last resort for what the hooks cannot express. |
| `gridRoot` | Grid root `HTMLElement`; deferred. |

A module adds its own keys by augmenting `IGridServiceMap` and calling `grid.services.provide(key, value)`.

Row node id = `record.getRecordId()`; `node.data` is the `IRecord`.

### React hooks (only inside what the grid draws: cells, headers, overlays, surfaces)

| Hook | Returns |
|---|---|
| `useGrid()` | The `IGrid`; reach its objects as `useGrid().cells`, `.fields`, `.provider`. Not reactive to their state. |
| `useGridService(key)` | `gridApi` or `gridRoot`: `undefined` first, re-renders once provided. |
| `useGridServices<TMap>()` | The registry, typed with your own service map. |
| `useGridModule(name)` | Module instance; **throws** if the grid lacks the module. |
| `useGridCell()` | `ICell` inside `Grid.Cell.Root` (throws elsewhere); re-renders on value change/save and `cell.render()`: `getRecord()`, `getColumnName()`, `getColDef()`, `getNode()`, `getTheme().get()`, `isLoading()`, `isLocked()`, `isBeingEdited()`, `startEditing()`, `getField()`, `render()`. |
| `useGridField()` | `IGridField \| undefined` inside `Grid.Cell.Field`. |
| `useGridColumnHeader()` | `IColumnHeader` inside `Grid.ColumnHeader.Root` (throws elsewhere): `getColumn()` (`undefined` for unbound), `getColDef()`, `getName()`, `getTitle()`, `isRequired()`, `getAdornments(placement?)`, `openMenu()`, `closeMenu()`, `events.onMenuVisibilityChanged`. |

### Columns

From each provider `IColumn` (hidden columns skipped): `name` (= `colId`, record property), `dataType`, `displayName` (header), `visualSizeFactor` (width px, default 200; resize written back), `order` (move written back), `isHidden`, `isPrimary` (link to record), `disableSorting`, `grouping`, `aggregation`, `metadata`.

`metadata` (provider fills omitted keys): `IsValidForUpdate` (default `true`, `false` for File/Image and grouped columns; `false` locks the column), `RequiredLevel` (`1`/`2` = required, header asterisk with editing; a per-record `setRequiredLevelExpression` validates without the asterisk), `MaxLength`, `MinValue`/`MaxValue` (whole/decimal only), `SupportedFilterConditionOperators` (`[]` disables filtering), `CanBeGrouped`, `SupportedAggregations` (`'sum' | 'avg' | 'min' | 'max' | 'count' | 'countcolumn'`), `OptionSet` (`{ Value, Label, Color }[]`; two options need `0` and `1`), `Precision`.

Editors (editing module): text box, multi-line, number, duration, date picker, option set drop-down, multi-select, toggle (two options), lookup search (needs Xrm + FetchXml provider); File/Image never edit.

**Column definition** = AG Grid `ColDef<IRecord>` with grid `context` (`IGridColumnContext`):

| `context` key | Type | Meaning |
|---|---|---|
| `isPrimary` | `boolean` | Value drawn as link that opens the record. Set it only when the app opens one (`grid.hooks.openRecord`, or a host such as Dataverse); a link that goes nowhere is a dead end. |
| `isRequired` | `boolean` | Header asterisk only (editing sets it from `RequiredLevel`); validates nothing. |
| `alignment` | `'left' \| 'center' \| 'right'` | Default `'right'` for whole/decimal/currency. |
| `widthOffset` | `number` | Unsaved extra px (grouping adds 80 to grouped columns). |
| `isRowResizable` | `boolean` | Row-height grip; default on for text area / `Multiple`. |
| `oneClickEdit` | `boolean` | Editing module: draw the editor control in the cell, no editor popup (two options become a switch). |
| `control` | `{ parameters?, renderer?: { name?, parameters? }, editor?: { name?, parameters? } }` | Control (PCF name) and parameters per mode; `cells.hooks.control` has the last word. |
| any other key | `unknown` | Yours; read back with `getColumnContext(colDef)`. |

Always spread `context` when changing it. Columns added by modules: `RECORD_SAVE_COLUMN_KEY` (`'recordSaveStatus'`, editing; removed when row selection draws the status in its checkbox cell), `RECORD_LOCK_COLUMN_KEY` (`'recordLock'`, editing; hidden until a row is locked), `SELECTION_COLUMN_KEY` (`'__checkbox__virtual'`, row selection, pinned first), `GROUP_EXPANSION_COLUMN_KEY` (`'groupExpansion'`, grouping, only while grouped).

### Control parameters read by `Grid.ValueRenderer`

Set as `{ raw: … }` in `context.control.parameters` or `result.control.parameters` of the `control` hook: `Placeholder` (empty text, default `---`), `PrefixIcon`/`SuffixIcon` (Fluent `IIconProps`), `IsPrimaryColumn`, `EnableNavigation`, `EnableOptionSetColors`, `IsMultiline` (wraps up to 6 lines), `ColumnAlignment`. It reads the value from `Record`/`Column`, so setting `value` changes nothing. Editors take their own control's parameters.

### Editing, saving, validation

- Editor opens on double-click, F2, Backspace or a typed character; Enter commits and moves down, Shift+Enter up, Esc closes and **keeps** what was typed. Text inputs commit when the editor closes; closing pickers/toggles commit on pick; date-time, multi-select and lookup commit on every pick.
- Edits stay as unsaved changes on the record. `provider.save()` saves all dirty records (ribbon **Save**; grid shows loading overlay), `provider.clearChanges()` / `record.clearChanges()` discards. `createEditingModule({ enableAutoSave: true })` saves a record on each commit (paste: once per record) and removes the ribbon's Save/Discard commands.
- Save status column: spinner while `record.isSaving()`, green check for 2 s after success, red icon after failure until dismissed; click lists errors under each column's header name. Lives on screen only (lost on scroll-out or remount).
- Validation runs in every grid (with or without editing): `validation.hooks.result` first; built-in checks (required, `MaxLength`, `MinValue`/`MaxValue`, number/email/URL/date format) only while no hook sets an error. Invalid cell: error icon + tooltip, red outline while focused; a record with an invalid value is refused before `onRecordSave`. Adding any validation hook makes the grid own every column's `record.expressions.setValidationExpression`, overwriting yours.
- Refused save: provider `onRecordSave` resolves `{ recordId, success: false, fields: [], errors: [{ fieldName?, message }] }` (omit `fieldName` for record-level), or throws. Record keeps its values and stays dirty.
- Read-only: column `IsValidForUpdate: false`, locks (below), `record.expressions.setDisabledExpression`, File/Image. `record.setValue()` ignores all locks.

### Locks and inactive records (editing module)

| Level | Starts locked when | Hook (`editing.locks.hooks.*`) | Drawn as |
|---|---|---|---|
| column | `metadata.IsValidForUpdate` falsy | `column(result, { columnName })` | Lock adornment in header |
| row | `!record.isActive()` | `row(result, { record })` | Dimmed row (`LOCKED_RECORD_ROW_CLASS`), lock in `RECORD_LOCK_COLUMN_KEY` |
| cell | column or row locked, or the record's field is disabled | `cell(result, { record, columnName })` | Lock icon in cell |

`result.isLocked` arrives pre-set. Only the `cell` hook reliably **opens** a cell (see Pitfalls). Without the editing module everything is read-only. Also `locks.isColumnLocked(name)`, `isRowLocked(record)`, `isCellLocked(record, name)`. Memory, FetchXml and Power Apps providers report every record active: lock inactive rows yourself (`statecode`) in a `row` hook.

### Summary rows

Group rows and the totals row are records too; hooks and events run for them. `record.getDataProvider().getSummarizationType()`: `'none'`, `'grouping'` or `'aggregation'`. Cell hooks get `row: 'record' | 'group' | 'total'` and the shown `value`/`formattedValue`. `record.getValue('col')` is `null` on summary rows, so rules on empty values hit them. Their cells are always locked.

## Modules

`IGridModule<TName>`: `{ name, priority?, onLoad(grid, { signal }), onDestroy?(instance), agGridModules? }`. All built-in factories use load `priority` 0; their **hooks** use `GRID_MODULE_PRIORITY`. All parameters are read at mount. Enterprise modules need a licence (see `createLicenseModule`).

| Factory | Name | Enterprise | Adds |
|---|---|---|---|
| `createClientSideRowModelModule()` | `rowModel` | no | Client-side row model (`type: 'clientSide'`). |
| `createServerSideRowModelModule()` | `rowModel` | yes | Server-side row model (`type: 'serverSide'`). |
| `createEditingModule({ enableAutoSave? = false })` | `editing` | no | Editors, `oneClickEdit`, save status, locks, paste/fill writes. |
| `createRowSelectionModule({ mode: 'single' \| 'multiple' })` | `rowSelection` | no | Checkbox column; selection lives on the provider. |
| `createCellRangeSelectionModule(options?)` | `cellRangeSelection` | yes | Range highlighting; AG Grid `CellSelectionOptions` (`suppressMultiRanges`, `handle: { mode: 'range' \| 'fill', direction? }`, `enableHeaderHighlight`). The fill handle shows only with `editing`, on provider columns of every data type but File, Image, Enum and Object, unless the rows are grouped by the column (a later `definitions` hook can set `suppressFillHandle` to hide it on more); no other column is filled: number, currency and duration columns copy one value and continue a series from several, date columns do the same by the step between the dates (Alt swaps: one value counts up, by a day for dates, several repeat), other columns repeat their source cells, and a fill into a column of another type, or into another option set or lookup column, reads the shown text like a paste, skipping cells it does not fit. `handle.setFillValue` replaces this and returns the value itself, not text to parse. |
| `createClipboardModule(options?)` | `clipboard` | yes | Copy; paste/cut/Delete with editing. `IGridClipboardOptions` = AG Grid's clipboard grid options (`clipboardDelimiter`, `copyHeadersToClipboard`, `suppressClipboardPaste`, `processCellForClipboard`, `processCellFromClipboard`, …). |
| `createSortingModule({ components? })` | `sorting` | no | Sort section in column menus (Shift = add level), arrow adornment. |
| `createFilteringModule({ components? })` | `filtering` | no | *Filter By* callout per column, funnel adornment. |
| `createGroupingModule(parameters?)` | `grouping` | yes | Group rows, chevrons, counts, expansion column. |
| `createAggregationModule(parameters?)` | `aggregation` | no | Totals in group rows and a pinned totals row. |
| `createLicenseModule({ key })` | `license` | — | `LicenseManager.setLicenseKey(key)`; one key licenses every grid on the page. Instance `void`. |

A PCF host grid adds `createInlineRibbonModule` (`inlineRibbon`: the host's commands in each highlighted row; `pcf.md`).

Without a licence AG Grid logs a console message and watermarks every grid on hosts other than `localhost`/`127.0.0.1`. Pass the module only when you have a key.

`createGroupingModule` parameters: `enableUserGrouping = true` (menu Group/Ungroup), `defaultExpandedLevel = -1` (0-based deepest level opened; -1 all closed), `pinGroupedColumns = true`, `maxSelectionGroupLoads` (how many groups ticking a group row may fetch before the selection is refused with an alert; no limit when unset), `components`. Nested or flat grouping (flat = one level per combination) is the `DatasetControl` view's `grouping: { type: 'nested' | 'flat' }`, not a module parameter (`dataset-control.md`).
`createAggregationModule` parameters: `enableUserAggregation = true` (menu *Totals* section), `enableTotalRow = true` (pinned totals row), `components`.

### Module instances (`grid.modules.get(name)`, `useGridModule(name)`; types `IEditing`, `IRowSelection`, `ISorting`, `IFiltering`, `IGridGrouping`, `IGridAggregation`, `IGridRowModel`)

- **editing**: `isEditing(record, col)`, `isBeingEdited(cell)`, `isEditorAvailable(record, colDef)`, `start(cell)`, `finish(cell)`, `isAutoSaveEnabled()`, `parse(text, col)` (text in the user's culture as a value of the column, `{ success, value }`), `locks` (also `getCellLockLevel(record, col)`: `'column' | 'row' | 'cell' | undefined`), `events.onEditedCellChanged(previous?, next?)` (`{ recordId, columnName }`).
- **rowSelection**: `getMode()`, `selectRecords(provider, ids)`, `toggleRecord(record)`, `isSelectionColumn(columnName)`, `getRecordSelectionState(node)`, `isRecordSelectionDisabled(record)`, `hooks.{selectRecords, selectionState}`. Its click gate is a `columns.addMouseEventSuppressor`, so a column you add is covered too. Selection lives in `provider.getSelectedRecordIds()` / `setSelectedRecordIds(ids)` (bypasses the hooks).
- **sorting**: `sortColumn(col, descending?, appendToExisting?)`, `clearColumnSorting(col)`, `isColumnSortable(column)`, `isSorted(column)`, `isSortedDescending(column)`, `getSorting()`.
- **filtering**: `openFilter(col, target?)` (target = header element), `closeFilter()`, `isColumnFilterable(column)`, `isFiltered(column)`, `getOpenColumnName()`, `getColumnFilter(col)`, `removeColumnFilter(col, saveToDataset?)`, `getFiltering()`, `hooks.filterControlParameters`, `events`.
- **grouping**: `setExpandedLevel(level)`, `getExpandedLevel()`, `getDeepestLevel()` (-1 ungrouped, 0 flat), `canGroupColumn(column)`, `toggleColumnGroup(col)`, `toggleGroup(node)`, `isGroupRow(node)`, `isColumnGrouped(column)`, `getGroupedCount(record, col)`.
- **aggregation**: `addAggregation(col, fn)` (names the alias), `removeAggregation(alias)`, `canAggregateColumn(column)`.
- **rowModel**: `type`, `refresh()`. **cellRangeSelection**, **clipboard**: nothing public.

Grouped columns move first, are pinned and locked; zebra is off while grouped; a group-row checkbox selects the whole group. Grouping and totals are provider state: preset them with `provider.grouping.addGroupBy({ columnName, alias: '<col>_group' })` and `provider.aggregation.addAggregation({ columnName, alias: '<col>_<fn>', aggregationFunction })` after the provider has its columns; ungroup with `provider.grouping.removeGroupBy(alias)`. Totals cover the whole filtered list and saved values; they change after load/save/delete.

Sorting/filtering are provider state too: preset with the provider's sorting/filtering before load. No event fires when sort/filter/group/totals change: each reloads the provider, so follow `grid.events.onDataLoaded`. A filter written in code must match the callout's format: option set values as strings (`'4'`, arrays for `In`/`NotIn`), dates `'YYYY-MM-DD'`, *Contains* = `Like` + `'%text%'`, valueless operators `''`.

## Extension points

### Hooks

`IHookPoint<THook>.add(hook, priority = 0) => remove`; ascending priority, then insertion order; a hook mutates its first argument. Every built-in hook runs below 0 (`HOOK_PRIORITY` = `{ core: -3000, module: -2000, extension: -1000 }`), so a hook at the default 0 runs after every module and has the last word: overriding a module needs no priority. Modules add theirs at `GRID_MODULE_PRIORITY`, in the module band in this order: `rowModel`, `editing`, `rowSelection`, `editingSelectionColumn`, `cellRangeSelection`, `sorting`, `filtering`, `grouping`, `aggregation`, `clipboard`. Pass a lower number only to run before one, such as `GRID_MODULE_PRIORITY.grouping - 1`.

| Hook point | Signature | Decides |
|---|---|---|
| `cells.hooks.control` | `(result: { control: { name, parameters } }, { record, columnName, row, value, formattedValue, takesInput })` | Control (PCF name) and its parameters per cell; `takesInput` is true in editors and in-place cells. |
| `cells.hooks.theme` | `(builder: ThemeBuilder, { record, columnName, row, value, formattedValue })` | `builder.tint(hue, 'subtle' \| 'strong' \| 'solid')`, `builder.colors.{primary, background, text}`, `builder.edit(key, theme => …)` (one key = one edit, cached). A cell coloured for its own value reads `value`, `undefined` where the cell shows none (a grouped column in a record row). |
| `cells.hooks.loading` | `(result: { isLoading }, params)` | Shimmer instead of value. |
| `cells.hooks.row` | `(result: { row, valueColumnName? }, { record, columnName })` | Which kind of row a cell is in and which column its value is read from; the grouping and aggregation modules set it for their rows. |
| `cells.hooks.commands` | `(result: { commands: IUiCommand[], overflowCommands: IUiCommand[] }, params)` | Buttons shown while row hovered/focused/selected. `IUiCommand`: `{ key, text, iconName?, iconUrl?, iconOnly?, title?, disabled?, checked?, destructive?, commands?, onExecute? }`; `destructive: true` draws the icon in the error colour. |
| `rows.hooks.height` | `(result: { height? }, { record, node })` | Row px; unset = `rowHeight`; a user-dragged height wins. |
| `columns.hooks.definitions` | `(columnDefs: ColDef<IRecord>[]) => void` | AG Grid column definitions; mutate, push, splice. Runs when AG Grid is ready and on every load. |
| `columns.headers.hooks.menuSections` | `(sections: { key, title, commands: IUiCommand[] }[], header)` | Column menu (built when opened). Module keys: `'sorting'`, `'filtering'`, `'grouping'`, `'aggregation'`. |
| `columns.headers.hooks.adornments` | `(adornments: { key, placement: 'prefix' \| 'suffix', title?, onRender? }[], header)` | Beside the name; `title` joins the tooltip. Module keys: `'lock'`, `'sort'`, `'filter'`, `'total'` (suffix), `'grouping'` (prefix). |
| `columns.headers.hooks.theme` | `(builder, header)` | Header colours. |
| `validation.hooks.result` | `(result: { error, errorMessage }, { record, columnName })` | Every column of every record; error refuses the save. |
| `hooks.surfaces` (on the grid) | `(surfaces: { key, onRender: () => JSX.Element \| null }[])` | What modules draw inside the grid after the rows (built-in `'filterCallout'`). |
| `theme.hooks.agTheme` | `(result: { theme }, fluentTheme)` | Replace AG Grid theme (`result.theme = result.theme.withParams({...})`). Mount only. |
| `theme.hooks.styles` | `(result: { styles: IStyle[] }, fluentTheme)` | Push styles for the grid root. Mount only. |
| `grid.hooks.openRecord` | `(request) => void` | See `IGrid`. |
| `grid.hooks.agGridInitialOptions` / `agGridOptions` | `(result: { options }) => void` | AG Grid options. |
| `editing.locks.hooks.column/row/cell` | `(result: { isLocked }, …)` | Locks. |
| `rowSelection.hooks.selectRecords` | `(selection: { recordIds, isCancelled }, { provider }) => void \| Promise<void>` | Change ids or cancel before the provider is written; awaited in order. Header-checkbox untick and direct provider calls skip it. |
| `rowSelection.hooks.selectionState` | `(result: { state: 'checked' \| 'unchecked' \| 'indeterminate' }, { node, record })` | How a checkbox reads. |
| `filtering.hooks.filterControlParameters` | `(result: { parameters }, { column, control: 'operator' \| 'value', index })` | Filter callout controls' parameters; `index` 1 = second *Between* value. |

`rows.addRowClass(className, rule: ({ record, node }) => boolean) => remove` is not a hook: one rule per class name; pinned rows never get it.

### Redrawing after a hook's input changes

A record value change redraws that record's cells by itself. Otherwise:

| Changed input of | Call |
|---|---|
| cell control/parameters/theme/loading/commands/lock/validation | `cells.render()` / `cells.render({ columnNames, recordIds })` / `cells.getCell(r, c)?.render()` |
| row lock (dimmed row, lock column) | `cells.render()` + `provider.refresh()` |
| column lock, column definitions | `provider.refresh()` |
| row class rule | `rows.refreshRowClasses(records)` |
| header adornments / colours | `columns.headers.render()` |
| row height | `grid.services.get('gridApi').resetRowHeights()` |
| AG Grid options | `grid.refreshAgGridOptions()` |
| initial options, AG Grid theme, grid styles | remount (new `key`) |

### Events

`addEventListener(name, listener)` returns the remover.

| Emitter | Event (args) |
|---|---|
| `grid.events` | `onDataLoaded()` |
| `grid.lifecycle.events` | `onStatusChanged(status)`, `onDestroyed()` |
| `provider` | `onLoading(isLoading)`, `onRecordLoaded(record)`, `onRecordColumnValueChanged(record, columnName, newValue)`, `onRecordsSelected(ids)`, `onBeforeRecordSaved(record)`, `onAfterRecordSaved(result)` (every record save incl. auto-save and refused, `success: false` + `errors`), `onAfterSaved(results)` (after `provider.save()`), `onError(message)`, `onNewDataLoaded()` |
| `columns.events` | `onCellDoubleClicked(record, columnName)`, `onColumnsChanged(columns)` |
| `rows.events` | `onRowClicked(record)`, `onHighlightedRowsChanged()` |
| `cells.events` | `onFocusedCellChanged(record?, columnName?)` |
| `editing.events` | `onEditedCellChanged(previous?, next?)` |
| `filtering.events` | `onFilterOpened(columnName)`, `onFilterClosed()` |

Listeners on the grid, its objects and its modules die with the mount; the provider outlives it: unsubscribe (return the remover from a `gridApi` observer).

### Parts (`Grid.*`)

- `Grid.ClientSide`, `Grid.ServerSide`: the grid with its row model (see Components and row models).
- `Grid.Cell`: `Renderer`, `EmptyRenderer`, `FieldRenderer`, `Root` (AG Grid params + `takesInput?`, `theme?`, `components?: { container, resizeGrip }`; the themed element the cell is drawn in, with the resize grip on resizable columns outside pinned rows; outermost, cannot nest), `Loading`, `LockIcon`, `Control`, `ColumnControl`, `Commands`, `FieldError`, `Field` (`{ record, name }`, binds `useGridField`), `NestedRoot`, `LegacyNestedControl`.
  `Grid.Cell.Renderer` composes: `Root > Loading > (LockIcon, Control > ColumnControl, Commands, FieldError)`. Provider columns use it wrapped in `Field`.
- `Grid.ColumnHeader`: `Renderer`, `Root` (`column`, `eGridHeader?`, `theme?`, `components?: { container }`; the themed box the header is drawn in), `Button` (opens the menu; wraps `Prefix`, `Content`, `Suffix`), `Prefix`, `Content`, `Label`, `RequiredMarker`, `Suffix`, `Menu` (sibling of `Button`). `Grid.ColumnHeader.Renderer` composes `Root > (Button > (Prefix, Content > (Label, RequiredMarker), Suffix), Menu)`; a header with no menu leaves `Button` out. `Grid.Overlay.EmptyState`; `Grid.Row.{Loading, Error}`; `Grid.Surfaces`.
- `Grid.Editing.Cell.Editor`: the editor cell (`Root takesInput > Loading > Control > ColumnControl`); `Grid.Editing.Cell.FieldEditor` binds it to a field.
- Module cells (drawn by the modules; usable in your own renderers): `Grid.Grouping.Cell`, `Grid.Aggregation.AggregateCell`, `Grid.Aggregation.TotalCell`, `Grid.RowSelection.Cell`, `Grid.RowSelection.Header`, `Grid.Grouping.ExpansionHeader`, `Grid.Editing.RecordSaveIndicatorCell`, `Grid.Editing.RecordSaveSelectionCell`, `Grid.Editing.RecordLockIndicatorCell`; each takes `{ theme?, components? }`. Other module parts: `Grid.Grouping.Count`, `Grid.Aggregation.TotalValue`, `Grid.RowSelection.Checkbox`, `Grid.Filtering.{Callout, CalloutHost, DatasetColumnFiltering}`, `Grid.Editing.{RecordSaveIndicator, RecordLockIcon}`.
- `Grid.ValueRenderer`: PCF-style control `{ context, parameters: IGridValueRendererParameters, className?, components? }`.
- `Grid.Ui`: the plain UI, no grid behind it. `Grid.Ui.Cell.*`, `Grid.Ui.ColumnHeader.*`, `Grid.Ui.Row.*` mirror the adapters; `Grid.Ui.ValueRenderer` with `AffixIcon`, `Text`, `Link`, `Lookup`, `File`, `OptionSet` (+ `Option`). A module's plain UI is `Grid.<Module>.Ui` (`Grid.Grouping.Ui.Toggle`, `Grid.Filtering.Ui.Callout`, `Grid.Sorting.Ui.Icon`…).
- Each slot default is a part too: `Grid.Ui.Cell.Commands.CommandBar`, `Grid.Ui.Row.Error.MessageBar`, `Grid.Grouping.Ui.Toggle.Button`. Render it with changed props instead of calling a `…Components` object.
- `Grid.Ui.ValueRenderer.OptionSet`: `{ options: { label, value?, color? }[], alignment?, components?: { onRender, onRenderOption } }` — standalone coloured tags.

### Slots

Slots are `Partial` objects merged over defaults. Pass a column's slots through its definition: `cellRendererParams: { theme?, components: IGridCellRendererComponents }`, `cellEditorParams: { theme?, components: React.ComponentProps<typeof Grid.Editing.Cell.Editor>['components'] }`, `headerComponentParams: { theme?, components: React.ComponentProps<typeof Grid.ColumnHeader.Renderer>['components'] }`.

| Where | Key → slots |
|---|---|
| Grid `components` (`IGridComponents`) | `overlays.emptyState` → `onRender`, `onRenderIcon`, `onRenderText` (`ComponentProps<typeof DatasetControl.Ui.EmptyState>['components']`); `rows.loading` → `onRender(props)`; `rows.error` → `onRender({ className, message })` |
| `IGridCellRendererComponents` | `columnControl.onRender(props: IGridValueRenderer, defaultRender)` (only slot with `defaultRender`); `control`, `container` → `onRender(divProps)`; `loading.onRender({ className, isLoading, children })`; `resizeGrip` → `onRender`, `onRenderGrip`; `commands` → `onRender`, `onRenderCommandBar({ className, commands, overflowCommands, imageIconClassName })`; `fieldError` → `onRenderOutline(divProps)` (keep its `className`), `onRenderIcon({ className, message })`; `lockIcon.onRender({ className, message? })` |
| `React.ComponentProps<typeof Grid.Editing.Cell.Editor>['components']` | `resizeGrip`, `container`, `loading`, `control`, `columnControl` |
| `React.ComponentProps<typeof Grid.ValueRenderer>['components']` | `onRender`, `onRenderText`, `onRenderLink`, `onRenderLookup`, `onRenderFile`, `options` (`Grid.Ui.ValueRenderer.OptionSet` slots), `affixIcon` |
| `React.ComponentProps<typeof Grid.ColumnHeader.Renderer>['components']` | `container.onRender(divProps)`, `button.onRender({ className, title?, children, onOpenMenu })`, `prefix`/`suffix`/`content` → `onRender(divProps)`, `label.onRender({ className, text? })`, `requiredMarker.onRender`, `menu.onRender({ className, groups, anchor?, onDismiss })` |
| `createSortingModule({ components })` | `sortIcon.onRenderIcon({ descending })` |
| `createFilteringModule({ components })` | `filterIcon.onRenderIcon()`; `filterCallout` → `onRender(IUiCalloutRenderProps)`, `header.{onRender, onRenderTitle({ className, text }), onRenderCloseButton({ className, onClose })}` |
| `createGroupingModule({ components })` | `groupingIcon.onRenderIcon()`; `groupCell` → `container`, `loading`, `control`, `columnControl`, `commands`, `toggle.{onRender, onRenderButton({ className, isExpanded, text?, onToggle })}`, `count.onRender({ className, count })` |
| `createAggregationModule({ components })` | `totalCell` → `container`, `loading`, `commands`, `totalValue.{onRender, onRenderLabel({ className, text? }), onRenderValue(…)}`; `aggregateCell` → `container`, `loading`, `control`, `columnControl`, `commands` |
| Save status (cellRendererParams of `RECORD_SAVE_COLUMN_KEY`, or `SELECTION_COLUMN_KEY` with row selection) | `container`, `indicator.{onRender({ className, rootRef, children }), onRenderStatus({ className, state: 'saving' \| 'succeeded' \| 'failed', onToggleErrors })}`, `errorCallout` (`header`, `error`, `footer` nested) |
| `RECORD_LOCK_COLUMN_KEY` cellRendererParams | `container`, `lockIcon` |
| `SELECTION_COLUMN_KEY` | cell: `container`, `checkbox.{onRender, onRenderCheckbox(IUiCheckboxRenderProps)}` (container takes the click); header (`headerComponentParams`): `headerCheckbox.{onRender, onRenderCheckbox}` |
| `GROUP_EXPANSION_COLUMN_KEY` headerComponentParams | `expandCollapse.{onRender, onRenderButton({ className, action: 'expand' \| 'collapse', title, disabled, onClick })}` |

Restyle module columns from a `columns.hooks.definitions` hook at the default priority, which runs after they exist. Strings: override the label sets with `App`'s `labels`, or `LabelsProvider` around one grid.

### Writing a module

```ts
//types.ts: must import or export something, or it replaces the package's types
declare module '@talxis/base-controls' {
    interface IGridModuleMap {
        unsavedChanges: IUnsavedChanges;
        closedDeals: void;
    }
}
export interface IUnsavedChanges {
    getCount(): number;
    subscribe(listener: (count: number) => void): () => void;
}
```

```tsx
import * as React from 'react';
import { MessageBar } from '@fluentui/react';
import { IGridModule, useGridModule } from '@talxis/base-controls';

const UnsavedBar = () => {
    const module = useGridModule('unsavedChanges');
    const [count, setCount] = React.useState(module.getCount);
    React.useEffect(() => module.subscribe(setCount), []);
    return count ? <MessageBar>{count} unsaved</MessageBar> : null;
};

export const unsavedChangesModule: IGridModule<'unsavedChanges'> = {
    name: 'unsavedChanges',
    onLoad: grid => {
        const provider = grid.provider;
        const listeners = new Set<(count: number) => void>();
        const getCount = () => provider.getDirtyRecordIds().length;
        const notify = () => listeners.forEach(listener => listener(getCount()));
        grid.hooks.surfaces.add(surfaces => {
            surfaces.push({ key: 'unsavedChanges', onRender: () => <UnsavedBar /> });
        });
        //the provider outlives the grid: the cleanup runs as AG Grid goes
        grid.services.observe('gridApi', () => {
            const removers = [provider.addEventListener('onRecordColumnValueChanged', notify), provider.addEventListener('onAfterRecordSaved', notify)];
            return () => removers.forEach(remove => remove());
        });
        return { getCount, subscribe: listener => { listeners.add(listener); return () => listeners.delete(listener); } };
    },
};
```

Rules: `name` unique per grid (duplicates fail the mount). Modules that take parameters are factories (`createXModule(params)`) and read changing values through getters/refs. Reach other modules with `grid.modules.observe(name, …)`, or set `priority: 1` to load after all built-ins and use `get`. `onLoad` may be async; `signal` aborts when the mount goes. Keep state with `grid.state`, read it once `gridApi` is there. To add a typed service, augment `IGridServiceMap` the same way and `grid.services.provide('myKey', value)`. List AG Grid modules your code needs in `agGridModules` (registered page-wide).

## Recipes

**Lock closed records, keep one column open**
```ts
const onSetup = (grid: IGrid) => grid.modules.observe('editing', editing => {
    editing.locks.hooks.row.add((result, { record }) => { if (Number(record.getValue('stage')) >= 4) result.isLocked = true; });
    editing.locks.hooks.cell.add((result, { record, columnName }) => { if (columnName === 'stage' && Number(record.getValue('stage')) >= 4) result.isLocked = false; });
});
```

**Custom validation**
```ts
grid.validation.hooks.result.add((result, { record, columnName }) => {
    if (columnName === 'discount' && Number(record.getValue('discount')) > 10) { result.error = true; result.errorMessage = 'Max 10%.'; }
});
```
A hook runs for every value, also ones loaded that way; to judge only what the user changed, test `record.isDirty(columnName)`: `columnName === 'closedate' && record.isDirty('closedate') && dayjs(record.getValue('closedate')).isBefore(dayjs(), 'day')`.

**Refuse a save server-side** (in `DealsProvider.onRecordSave`)
```ts
const response = await fetch('/api/deals', { method: 'PUT', body: JSON.stringify(record.getRawData()) });
if (!response.ok) return { recordId: record.getRecordId(), success: false, fields: [], errors: [{ fieldName: 'discount', message: await response.text() }] };
return super.onRecordSave(record);
```

**Pin a column, make it a link, open records in your panel** (a link only with the open that goes with it)
```ts
grid.columns.hooks.definitions.add(defs => {
    const name = defs.find(def => def.colId === 'name')!;
    name.pinned = 'left';
    name.context = { ...name.context, isPrimary: true };
});
grid.hooks.openRecord.add(request => { request.isHandled = true; openPanel(request.reference.id.guid); });
```

**Take a column out of sorting**: `columns.hooks.definitions.add(defs => { defs.find(d => d.colId === 'notes')!.sortable = false; })`, which runs after sorting set `sortable`. Or `disableSorting: true` on the `IColumn`. No filtering: `metadata.SupportedFilterConditionOperators: []`.

**Colour cells / rows, set a placeholder**
```ts
const cells = grid.cells;
const { red, green } = grid.fluentTheme.palette;
cells.hooks.theme.add((builder, { record, columnName, row, value }) => {
    if (row !== 'record') return;
    //value is undefined where the cell shows none, as in a grouped column
    if (columnName === 'closedate' && value && new Date(value as Date) < new Date()) builder.tint(red);
    if (Number(record.getValue('stage')) === 4) builder.tint(green, 'subtle'); //whole row
});
cells.hooks.control.add((result, { columnName }) => { if (columnName === 'closedate') result.control.parameters.Placeholder = { raw: 'Not planned' }; });
```

**Cell command**
```ts
grid.cells.hooks.commands.add((result, { record, columnName, row }) => {
    if (columnName !== 'closedate' || row !== 'record') return;
    result.commands.push({ key: 'push', text: 'Push a week', iconName: 'Forward', iconOnly: true, onExecute: () => { grid.fields.get(record, 'closedate').setValue(new Date(Date.now() + 7 * 864e5)); } });
});
```

**Own cell content with fallback**
```tsx
probability.cellRendererParams = { components: { columnControl: { onRender: (props, defaultRender) =>
    Number(props.parameters.Record.raw.getValue('probability')) === 100 ? <b>Won</b> : defaultRender(props) } } };
```

**Change what the default draws** (`defaultRender` takes changed `IGridValueRenderer` props: `parameters.PrefixIcon`/`SuffixIcon` `{ raw: IIconProps | null }`, `Placeholder`, `IsMultiline`…)
```tsx
import type { IGridCellRendererComponents, IGrid } from '@talxis/base-controls'

const warnBelow1000: IGridCellRendererComponents = {
    columnControl: {
        onRender: (props, defaultRender) => Number(props.parameters.Record.raw.getValue('value')) >= 1000
            ? defaultRender(props)
            : defaultRender({ ...props, parameters: { ...props.parameters, PrefixIcon: { raw: { iconName: 'Warning', title: 'Under 1,000' } } } }),
    },
}
const onSetup = (grid: IGrid) => grid.columns.hooks.definitions.add(colDefs => {
    const value = colDefs.find(colDef => colDef.colId === 'value')
    if (value) value.cellRendererParams = { ...value.cellRendererParams, components: warnBelow1000 }
})
```
Without a slot, `cells.hooks.control` sets the same parameter per cell: `result.control.parameters.PrefixIcon = { raw: { iconName: 'Warning' } }`.

**Column of your own (unbound)**
```tsx
const WeightedCell = (props: IGridCellParams) => <Grid.Cell.Root {...props}><Grid.Cell.Loading><Grid.Cell.Control>
    <Weighted /></Grid.Cell.Control></Grid.Cell.Loading></Grid.Cell.Root>;
const Weighted = () => {
    const record = useGridCell().getRecord();
    const text = usePcfContext().formatting.formatCurrency(Number(record.getValue('value')) * Number(record.getValue('probability')) / 100, 2);
    return <Grid.Ui.ValueRenderer value={{ type: 'text', text }} alignment='right' />;
};
columns.hooks.definitions.add(defs => defs.push(columns.createUnboundColDef({ colId: 'weighted', headerName: 'Weighted', initialWidth: 140, cellRenderer: WeightedCell, valueGetter: p => p.data ? Number(p.data.getValue('value')) : null, context: { alignment: 'right' } })));
```

**A provider column drawn your own way** (bound: `Grid.Cell.Field` around `Grid.Cell.Renderer`, so the lock, commands, error and editor stay the grid's)
```tsx
const Progress = () => {
    const percent = Number(useGridField()?.getValue() ?? 0);
    return <ProgressMeter percent={percent} text={usePcfContext().formatting.formatPercent(percent / 100, 0)} />;
};
const onRenderControl = (props: IGridValueRenderer, defaultRender: (props: IGridValueRenderer) => JSX.Element | null) =>
    props.parameters.CellType.raw === 'editor' ? defaultRender(props) : <Progress />;
const ProgressCell = (props: React.ComponentProps<typeof Grid.Cell.Renderer>) => <Grid.Cell.Field record={props.data} name={props.colDef!.colId!}>
    <Grid.Cell.Renderer {...props} components={{ ...props.components, columnControl: { onRender: onRenderControl } }} />
</Grid.Cell.Field>;
columns.hooks.definitions.add(defs => {
    const progress = defs.find(def => def.colId === 'progress');
    if (progress) progress.cellRenderer = ProgressCell;
});
```
`ProgressMeter` is your plain UI: props in, styles from `useTheme()` through a `get…Styles` factory in `styles.ts`.

**Header adornment and menu section**
```tsx
const headers = grid.columns.headers;
headers.hooks.adornments.add((adornments, header) => {
    if (header.getColDef().colId === 'discount') adornments.push({ key: 'limit', placement: 'suffix', title: 'Max 20%', onRender: () => <Icon iconName='Info' /> });
});
headers.hooks.menuSections.add((sections, header) => {
    if (header.getColDef().colId !== 'closedate') return;
    sections.push({ key: 'quick', title: 'Quick filters', commands: [{ key: 'all', text: 'Show all', onExecute: () => { provider.setFiltering(null); provider.refresh(); } }] });
});
```

**Open grouped and totalled**
```ts
const loadPipeline = async (): Promise<IDatasetControlStore> => {
    const store = await loadDeals();
    store.provider.grouping.addGroupBy({ columnName: 'owner', alias: 'owner_group' });
    store.provider.aggregation.addAggregation({ columnName: 'value', alias: 'value_sum', aggregationFunction: 'sum' });
    return store;
};
//<Grid.ClientSide modules={[createGroupingModule({ defaultExpandedLevel: 0 }), createAggregationModule()]} />
```

**Refuse selecting closed rows**: `grid.modules.observe('rowSelection', s => s.hooks.selectRecords.add((selection, { provider }) => { selection.recordIds = selection.recordIds.filter(id => !isClosed(provider.getRecordsMap()[id])); }))`.

**Drive from outside**: keep `grid` from `onReady`, then `grid.modules.get('sorting').sortColumn('closedate')` or `gridApi.ensureNodeVisible(gridApi.getRowNode(id)!, 'middle')`.

**AG Grid option toggled at runtime**: `grid.hooks.agGridOptions.add(result => { result.options.suppressMovableColumns = !isUnlockedRef.current; })`, then `grid.refreshAgGridOptions()` when it changes.

**Change a mount-only prop**: `<Grid.ClientSide key={String(autoSave)} modules={[createEditingModule({ enableAutoSave: autoSave })]} stateKey='deals' />`.

## Pitfalls

- **No `DatasetControl` around the grid** → throws *"This component must be rendered inside a DatasetControl."* No `App` around the app → controls throw.
- **`useGridModule(name)` throws** (*Nothing is provided as "name"*) when the module is not in `modules`. Use `useGrid().modules.find(name)` for optional modules. `grid.modules.get` in `onSetup` or a priority-0 module's `onLoad` throws too: use `grid.modules.observe(name, …)`.
- **Grid React hooks outside the grid tree** (in the component that renders the grid) fail: the grid context is undefined. Use `onSetup`/`onReady` and keep the `IGrid`.
- **`gridApi` in `onSetup`/`onLoad`/module `onLoad`** is not there yet: `services.observe('gridApi', …)`; `get('gridApi')` only from `onReady`.
- **Changing a mount prop or module parameter after mount does nothing**: remount with a new `key`.
- **Hook reads external state** (a Set, a toggle): nothing redraws until you call the matching render/refresh.
- **An empty cell painted strong** when the list is grouped: the hook coloured a cell from `record.getValue(column)`, but a grouped column's record cell shows nothing. Colour a cell for its value from the hook's `value`, which is `undefined` there.
- **Module overwrites what your hook set** (`sortable`, `pinned`): your hook passes a negative priority; leave it at the default 0. **A column swallows clicks or lets them through wrongly**: set its `suppressMouseEventHandling`, or `columns.addMouseEventSuppressor(params => …)` for every column. **Summary rows** reach hooks with `getValue()` `null`: guard with `row === 'record'`.
- **Opening a locked column/inactive row with a `column`/`row` hook does not open its cells**: the cell lock also ORs the record field's disabled state (which is derived from `IsValidForUpdate` and `isActive()`). Open cells in a `locks.hooks.cell` hook.
- **Filter values in code** in another format (numbers for option sets) make the callout open empty.
- **AG Grid api writes don't reach the provider**: `node.setDataValue` never changes the record (use `record.setValue`); autosized widths aren't saved; `gridApi.setGridOption` is overwritten by option hooks.
- **`refreshAgGridOptions()` compares by reference**: create objects/functions outside the hook, or they are re-applied every refresh. It does not rebuild columns (`provider.refresh()` does).
- **Module typing**: `IGridModule<'myName'>` fails to compile until `IGridModuleMap` is augmented.
- **`provider.grouping.addGroupBy` before the provider has columns, or `setColumns` afterwards**, drops the grouping; ungroup with `removeGroupBy(alias)` per level.
- **Legacy client API**: no compatibility module; Xrm-style scripts reach the grid only through record expressions (`setDisabledExpression` locks cells; validation hooks override `setValidationExpression`).
