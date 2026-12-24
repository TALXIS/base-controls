# Grid: show and edit records in rows

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers the grid: row models, modules, columns, editing, selection, sorting, filtering, grouping, totals, clipboard and the AG Grid licence.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

`Grid` draws the records of the `DatasetControl` around it, each value shown and edited by the control for its data type. Read this file to put a grid on the page and turn features on. To change how it looks or behaves (own cells, colours, buttons, locks, rules) read `talxis-frontend-grid-customize.md`. The header, paging and quick find around it are in `talxis-frontend-dataset-control.md`; loading and saving data is in `talxis-frontend-data.md`.

## A grid people can edit, sort and filter

```tsx
import ReactDOM from 'react-dom'
import { App, createEditingModule, createFilteringModule, createSortingModule, DatasetControl, Grid } from '@talxis/frontend'
import type { IDatasetControlStore } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, MemoryDataProvider } from '@talxis/frontend/data'
import type { IColumn, IRecord, IRecordSaveOperationResult } from '@talxis/frontend/data'

const deals = [
    { dealid: 'd1', name: 'Contoso renewal', stage: 1, value: 12000, closedate: '2027-01-20' },
    { dealid: 'd2', name: 'Fabrikam rollout', stage: 3, value: 31500, closedate: null },
]

const columns: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, visualSizeFactor: 260, metadata: { RequiredLevel: 2 } },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
]

class DealsProvider extends MemoryDataProvider {
    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        //call your API here
        return super.onRecordSave(record)
    }
}

const loadDeals = async (): Promise<IDatasetControlStore> => ({
    provider: new DealsProvider({ dataSource: deals, metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' }, columns }),
})

const Deals = () => <DatasetControl.Root onLoad={loadDeals} height='480px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createEditingModule(), createSortingModule(), createFilteringModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>

ReactDOM.render(<App><Deals /></App>, document.getElementById('root'))
```

Edits wait on the record until the user presses **Save**.

## Choose the grid

| Component | Needs a licence | Use it |
|---|---|---|
| `Grid.ClientSide` | no | By default. Draws the provider's page of records. |
| `Grid.ServerSide` | yes | When rows are grouped and the groups come from a server: a group's records are fetched when the user opens it. |

- **Without grouping both draw the same thing**: the records of the provider's current page. Neither loads more on scroll; paging is the `DatasetControl`'s.
- With grouping, `ClientSide` asks for the records of *every* group after each load, one request per group. That is right for `MemoryDataProvider`, and wrong for a server with many groups.
- A group that fails to load shows an error row in `ServerSide`. In `ClientSide` it just stays empty.
- `Grid.Root` is the grid without a row model; use it only when you put `createClientSideRowModelModule()` or `createServerSideRowModelModule()` into `modules` yourself.

| Provider | Where rows are sorted, filtered, grouped and totalled |
|---|---|
| `MemoryDataProvider` | In the browser, over all its data |
| `FetchXmlDataProvider` (also a PCF bound to a Dataverse view) | On Dataverse, over the whole filtered view, not only the page. Dates cannot be grouped. Totals or groups over more than 50,000 records fail with a message. |
| Your own `DataProvider` | In your API: you pass its state on (`talxis-frontend-data.md`) |

## Turn features on

A plain grid only shows records. Every feature is a module, and **none is on by default**.

| Module | Adds | Licence |
|---|---|---|
| `createEditingModule({ enableAutoSave? })` | Editors, locks, save status. Without it every cell is read-only. | no |
| `createSortingModule()` | Sort commands in the column menu; Shift adds a level | no |
| `createFilteringModule()` | *Filter By* in the column menu | no |
| `createRowSelectionModule({ mode: 'single' \| 'multiple' })` | A checkbox column; `mode` is required | no |
| `createAggregationModule({ enableUserAggregation?, enableTotalRow? })` | Totals in the column menu, a totals row, totals in group rows | no |
| `createGroupingModule({ … })` | Group rows by a column | yes |
| `createCellRangeSelectionModule({ … }?)` | Drag across cells, fill handle | yes |
| `createClipboardModule({ … }?)` | Copy; with editing also cut and paste | yes |
| `createLicenseModule({ key })` | Sets your AG Grid Enterprise key | – |

The header click opens the column menu once some module puts something into it.

## Props

| Prop | Default | Read | Notes |
|---|---|---|---|
| `modules` | `[]` | mount | |
| `enableNavigation` | `true` | mount | Links in cells: records, lookups, e-mail, phone and URL; double click opens the record in a read-only grid |
| `enableOptionSetColors` | `false` | mount | Draws options that have a `Color` as coloured tags |
| `enableZebra` | `true` | mount | Shades every other row; off while grouped |
| `rowHeight` | `42` | mount | Pixels; the header has the same height |
| `maxVisibleRows` | `15` | live | How far a grid without a height grows before it scrolls |
| `height` | none | live | A CSS length. Ignored when the `DatasetControl` has a `height` |
| `className` | none | live | On the grid's own element |
| `components` | | live | Empty state, loading row, error row (`talxis-frontend-grid-customize.md`, "Replace a piece the grid draws") |
| `stateKey` | none | mount | Keeps scroll position, focused cell and open groups under this key (`talxis-frontend-state.md`) |
| `onSetup(grid)` | | every mount | Before the modules load: add hooks and listeners here |
| `onLoad(grid)` | | every mount | Awaited after the modules load, before rows are drawn |
| `onReady(grid)` | | every mount | The rows are drawn; keep `grid` in a ref here |

"mount" means read once. To change such a prop, or a module's parameter, give the grid a new `key`:

```tsx
const DealsGrid = (props: { isEditable: boolean }) => <Grid.ClientSide
    key={String(props.isEditable)}
    stateKey='deals'
    modules={props.isEditable ? [createSortingModule(), createEditingModule()] : [createSortingModule()]} />
```

## Set the size

- Give the `DatasetControl` a `height` (`'100%'`, `'480px'`, `'60vh'`): the grid fills what the header and footer leave, and scrolls inside. This is the usual setup. Filling the window: `talxis-frontend-design.md`.
- With no height anywhere the grid grows with its rows up to `maxVisibleRows`, then scrolls.
- The grid is never lower than 220 px.
- One row taller than the others: `talxis-frontend-grid-customize.md`, "Row height". Long text (`Multiple`, `SingleLine.TextArea`) gets a grip in the cell to drag its row taller.

## Describe the columns

Columns come from the provider's `IColumn[]` (all keys, data types and value shapes: `talxis-frontend-records.md`). What the grid does with them:

| `IColumn` | In the grid |
|---|---|
| `displayName` | Header text |
| `dataType` | How the value is formatted, drawn and edited. Whole, decimal and currency are aligned right. |
| `visualSizeFactor` | Width in pixels, default 200; see "Set the widths" |
| `order` | Position; array order when left out |
| `isHidden` | Not drawn, still loaded and readable with `record.getValue()` |
| `isPrimary` | Drawn as a link that opens the record |
| `disableSorting` | No sort commands |
| `metadata.IsValidForUpdate: false` | Read-only, with one lock in the header |
| `metadata.RequiredLevel` `1` or `2` | Asterisk in the header (with editing), empty value refused |
| `metadata.SupportedFilterConditionOperators: []` | No filter |
| `metadata.CanBeGrouped: false`, `metadata.SupportedAggregations: []` | No grouping, no totals |

Pinning, minimum width, alignment, wrapped text and one-click editing have no key on `IColumn`. Set them on the column definition, in a hook:

```tsx
import { Grid } from '@talxis/frontend'
import type { IGrid } from '@talxis/frontend'

const setUpColumns = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        for (const columnDef of columnDefs) {
            switch (columnDef.colId) {
                case 'name':
                    columnDef.pinned = 'left'
                    break
                case 'notes':
                    columnDef.autoHeight = true
                    columnDef.minWidth = 240
                    break
                case 'done':
                    columnDef.context = { ...columnDef.context, oneClickEdit: true, alignment: 'center' }
                    break
            }
        }
    })
}

const Deals = () => <Grid.ClientSide onSetup={setUpColumns} />
```

`columnDef` is AG Grid's `ColDef`; `colId` is the column's `name`. The hook runs on every load, after the modules, so what it sets wins. More: `talxis-frontend-grid-customize.md`, "Change a column".

### Set the widths

- While all widths together fit into the grid, the columns **stretch in proportion** to fill it: 100 and 300 stay one to three. When they do not fit, every column keeps its own width and the grid scrolls sideways. Nothing ever gets narrower than its `visualSizeFactor`.
- So a value that is cut off needs a bigger `visualSizeFactor` on its column. 200 suits a name; a money, number or date column needs about 120 to 140, a long title 300. Longer text ends with an ellipsis and shows whole in the tooltip.
- **Where scrollbars float over the page** (touch screens, some Macs, headless browsers) they cover the end of the last column, half of the last row when the grid scrolls sideways, and the fill handle there. End a wide grid in a left-aligned column, or in `onSetup`: `grid.hooks.agGridOptions.add(result => { result.options.alwaysShowVerticalScroll = false })`. The cost: a grid that is shown again starts at its top, not where the user left it.
- Pinned columns, and those with `resizable: false` or `suppressSizeToFit: true` in the definition, never stretch.
- The user can drag any column between 40 px and any width. After the first drag nothing stretches any more. Width and position go back to the provider as `visualSizeFactor` and `order`, and `grid.columns.events` fires `onColumnsChanged(columns)`.
- In a definitions hook `columnDef.width` wins over `visualSizeFactor`. Status, lock and checkbox columns are 40 px each.

## Let people edit

Add `createEditingModule()`. Every data type has an editor except `File` and `Image`, which stay read-only:

| Data type | Editor |
|---|---|
| Text, e-mail, phone, URL, long text | Text box |
| Whole, decimal, currency | Number box |
| `Whole.Duration` | Duration box with suggestions |
| Dates | Date picker, with a time for date and time |
| Option set, multi-select | Drop-down |
| Two options | Drop-down; a switch with `oneClickEdit` |
| Lookup | Search box. It needs Dataverse; elsewhere draw an editor of your own. |

- **Start:** double click, F2, or typing. To have the control in the cell from the start (one click, no editor to open) set `oneClickEdit: true` in the column's `context`, as above. Good for two options and option sets. In `Grid.ClientSide` add the line of "Keep cells on the current records" with it.
- **Finish:** Enter moves down, Shift+Enter up, Tab to the next cell. **Escape keeps what was typed.** Text and number boxes write the value when they lose focus; pickers, drop-downs and switches at once.
- `Delete` clears the cell.
- Other ways to draw or replace an editor: `talxis-frontend-grid-customize.md`, "Replace an editor".

### Keep cells on the current records

Every load, a sort too, makes new record objects, but a cell of `Grid.ClientSide` whose value stayed the same keeps the old one. A link then opens the record with its old values, and what the user types into a `oneClickEdit` cell or a command in the row sets is lost: **the save reports success without it**. With any of these draw the rows again after each load, in `onSetup`:

```ts
grid.events.addEventListener('onDataLoaded', () => grid.services.get('gridApi').redrawRows())
```

### Save

| | `createEditingModule()` | `createEditingModule({ enableAutoSave: true })` |
|---|---|---|
| When | Edits stay on the records until **Save** in the ribbon (`<DatasetControl.Ribbon />`) or `provider.save()` | The record is saved after each changed cell; after a paste or fill once per record |
| Ribbon | **Save** and **Discard changes** | Both are removed |
| Use | People change several values and check them | Quick lists, checklists |

Without auto save, sorting, filtering, grouping or paging reloads the rows, so the user is asked first whether to drop the edits (`talxis-frontend-dataset-control.md`, "Unsaved changes").

### Where the user sees that something is wrong

- **Invalid value:** a red icon in the cell, its message as the tooltip. The record is not sent: `onRecordSave` is not called, and a save reports the message as refused.
- **Refused save:** every save of a record, by **Save**, auto save or `record.save()`, reports in a narrow cell at the start of its row (the checkbox cell when rows can be selected): a spinner, then a green check for two seconds, or a red icon. Hovering the red icon shows nothing. A **click** opens *"Your changes were not saved"* with one line per error, under the column's name when the error has a `fieldName`. The values stay in the row and stay unsaved.
- The red icon stays until the user presses *Dismiss* or the record is saved again. A redraw does not remove it, and neither does discarding the edit. It is **lost when the row scrolls out of view**, because it lives in the cell. So also list the reasons above the grid: `talxis-frontend-dataset-control.md`, "Where failures show".
- How to refuse a save: `talxis-frontend-data.md`, "Saving".

Rules beyond the column's own (`talxis-frontend-records.md`), such as a minimum for a **currency** column, whose `MinValue` and `MaxValue` are not checked, go into a validation hook: `talxis-frontend-grid-customize.md`, "Check values".

### Make cells read-only

| Read-only | How | The user sees |
|---|---|---|
| Everything | Leave the editing module out | No lock anywhere |
| A column, marked | `metadata: { IsValidForUpdate: false }` on the `IColumn` | One lock in the header, none in the cells |
| A column, unmarked | `columnDef.editable = false` in a definitions hook (not together with `oneClickEdit`) | No lock anywhere |
| Rows by a rule | `editing.locks.hooks.row` | A dimmed row with one lock at its start |
| Single cells by a rule | `editing.locks.hooks.cell` | A lock in **each** locked cell |

Do not lock whole columns with the `cell` hook: that is what fills a grid with padlocks. When most columns are read-only:

```ts
import type { IGrid } from '@talxis/frontend'

const EDITABLE_COLUMNS = ['quantity', 'note']

const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        for (const columnDef of columnDefs) {
            if (!EDITABLE_COLUMNS.includes(columnDef.colId ?? '')) {
                columnDef.editable = false
            }
        }
    })
}
```

The row and cell hooks are in `talxis-frontend-grid-customize.md`, "Lock rows and cells". `FetchXmlDataProvider` and `MemoryDataProvider` report every record as active, so an inactive Dataverse row is **not** locked by itself: lock it with a rule on `statecode`. Locks hold for people, not for code: `record.setValue()` ignores them.

## Open a record

A record opens when the user clicks a value in the `isPrimary` column, which is drawn as a link, or double-clicks a row in a grid **without** the editing module. A lookup value is a link to the record it points to; e-mail, phone, URL and file values are links too.

- In Dataverse (`FetchXmlDataProvider`) the record's form opens. `MemoryDataProvider` opens nothing: handle it yourself, or leave `isPrimary` out, so that no link leads nowhere. `enableNavigation={false}` also turns the links of e-mails, phones and lookups into text.
- Your own page or panel: add an `openRecord` hook and set `isHandled`.

```tsx
import React from 'react'
import { createSortingModule, Grid, Panel } from '@talxis/frontend'
import type { IGrid } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'

const DealsGrid = () => {
    const [openedRecord, setOpenedRecord] = React.useState<IRecord>()

    const onSetup = (grid: IGrid) => {
        //"Keep cells on the current records"
        grid.events.addEventListener('onDataLoaded', () => grid.services.get('gridApi').redrawRows())
        grid.hooks.openRecord.add(request => {
            request.isHandled = true
            setOpenedRecord(request.record)
        })
    }

    return <>
        <Grid.ClientSide onSetup={onSetup} modules={[createSortingModule()]} />
        <Panel isOpen={!!openedRecord} headerText={openedRecord?.getFormattedValue('name') ?? ''} onDismiss={() => setOpenedRecord(undefined)} />
    </>
}
```

`request.reference` is the record to open: the row's own, or a lookup's target when the user clicked a lookup (`request.columnName` says which).

## Select rows

`createRowSelectionModule({ mode })` adds the checkbox column. A click on a row selects it; Ctrl and Shift select more in `'multiple'`. The selection lives on the provider:

```tsx
import type { IDataProvider, IRecord } from '@talxis/frontend/data'

const watchSelection = (provider: IDataProvider, onSelected: (records: IRecord[]) => void) =>
    provider.addEventListener('onRecordsSelected', ids => onSelected(ids.map(id => provider.getRecordsMap()[id])))
```

- Read it with `provider.getSelectedRecordIds()`, set it with `setSelectedRecordIds(ids)`, empty it with `clearSelectedRecordIds()`. `addEventListener` returns the function that stops listening.
- **Every load of the provider clears the selection**: a sort, a filter, another page.
- In a grouped grid ticking a group selects all its records, loading them first; the ids you get are those of the records, never of the groups. `maxSelectionGroupLoads` of the grouping module limits how many groups one tick may load.
- Buttons that act on the selection go into the ribbon: `talxis-frontend-ribbon.md`.
- To show details of a clicked row: `grid.rows.events.addEventListener('onRowClicked', record => …)`.
- When a click opens something and only the **checkbox** should select, pass this as the grid's `onSetup`:

```ts
import type { IGrid } from '@talxis/frontend'

const selectByCheckbox = (grid: IGrid) => {
    grid.hooks.agGridOptions.add(({ options }) => {
        if (typeof options.rowSelection === 'object') {
            options.rowSelection.enableClickSelection = false
        }
    })
}
```

## Sort and filter

Both are state of the provider; the modules only add the menu. To open the grid already sorted or filtered, set the state where you create the provider. A filter must have the shape the filter panel writes, or the panel opens empty:

```ts
import { Operators, Type, type IDataProvider } from '@talxis/frontend/data'

const presetDeals = (provider: IDataProvider) => {
    provider.setSorting([{ name: 'closedate', sortDirection: 0 }])
    provider.setFiltering({
        filterOperator: Type.And.Value,
        conditions: [
            { attributeName: 'stage', conditionOperator: Operators.In.Value, value: ['1', '3'] },
            { attributeName: 'closedate', conditionOperator: Operators.OnOrAfter.Value, value: '2027-01-01' },
            { attributeName: 'name', conditionOperator: Operators.Like.Value, value: '%contoso%' },
        ],
    })
}
```

`sortDirection` is `0` ascending, `1` descending. Option values are strings (one value: `Equal` with `'1'`), dates `'YYYY-MM-DD'`, *Contains* is `Like` with `%` on both sides. After changing them on a grid that is already shown call `provider.refresh()`; `grid.modules.get('sorting').sortColumn('closedate')` does both.

## Group and total

```tsx
import { createAggregationModule, createGroupingModule, Grid } from '@talxis/frontend'
import { DataTypes, type IColumn } from '@talxis/frontend/data'

const columns: IColumn[] = [
    { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, grouping: { isGrouped: true } },
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, aggregation: { aggregationFunction: 'sum' } },
]

const Pipeline = () => <Grid.ClientSide modules={[createGroupingModule({ defaultExpandedLevel: 0 }), createAggregationModule()]} />
```

- **The modules draw, the columns decide.** A grouped column needs `createGroupingModule()` in the grid, a totalled one `createAggregationModule()`.
- `createGroupingModule`: `defaultExpandedLevel` (`-1`, the default, opens nothing; `0` opens the first level, `1` two), `enableUserGrouping` (`true`), `pinGroupedColumns` (`true`), `maxSelectionGroupLoads` (no limit).
- `createAggregationModule`: `enableUserAggregation` (`true`, the menu), `enableTotalRow` (`true`, the pinned row; without it totals show only in group rows).
- Functions: `sum`, `avg`, `min`, `max`, `count` (every record), `countcolumn` (records with a value). Numbers take all, dates `min`, `max` and the counts, everything else only the counts.
- The totals row and the group rows count **every record that passes the filter and the quick find, on all pages, with its saved values**. An unsaved edit does not change them; a save, a load or a delete does.
- A grouped column moves to the front, is pinned and cannot be edited. Its cells show the value in the group row and nothing in the record rows. A count stands beside it.
- A group holds at most 5,000 records; over that a dialog says the rest is not loaded.
- From code: `provider.grouping.addGroupBy({ columnName: 'owner', alias: 'owner_group' })`, `provider.grouping.removeGroupBy('owner_group')`, `provider.aggregation.addAggregation({ columnName: 'value', alias: 'value_sum', aggregationFunction: 'sum' })`, `provider.aggregation.removeAggregation('value_sum')`, then `provider.refresh()`. The alias is always `<column>_group` and `<column>_<function>`.

## Copy, paste and fill

- `createClipboardModule()` copies the focused cell or the selected cells as text. With the editing module it also pastes and cuts. Pasted text is read the way the user's culture writes numbers and dates; option labels work too. Text that does not fit the column is skipped without a message, locked cells are left alone.
- `createCellRangeSelectionModule()` lets people drag across cells. `{ handle: { mode: 'fill' } }` adds the fill handle, only together with the editing module: numbers and dates continue a series, everything else repeats.

## Licence

Grouping, `Grid.ServerSide`, cell ranges and the clipboard are AG Grid **Enterprise** features. Without a key they work, but AG Grid writes an error to the console and draws a watermark over the grid everywhere except on `localhost`. Everything else in this file is free.

The key is your organisation's own. Read it from configuration, never write it into the source, and pass the module only when there is one. One key counts for every grid on the page.

```tsx
import { createGroupingModule, createLicenseModule, Grid } from '@talxis/frontend'
import type { IGridModule } from '@talxis/frontend'

const getModules = (licenseKey?: string): IGridModule[] => [
    ...(licenseKey ? [createLicenseModule({ key: licenseKey })] : []),
    createGroupingModule(),
]

const Pipeline = (props: { licenseKey?: string }) => <Grid.ServerSide modules={getModules(props.licenseKey)} />
```

## Add and delete rows

`provider.newRecord()` adds the record to the provider, but the grid draws it only after the next load. To put it on screen at once and start typing (rows not grouped):

```ts
import type { IGrid } from '@talxis/frontend'

const addDeal = (grid: IGrid) => {
    const record = grid.provider.newRecord({ rawData: { stage: 1 } })
    const gridApi = grid.services.get('gridApi')
    gridApi.applyTransaction({ add: [record], addIndex: 0 })
    gridApi.startEditingCell({ rowIndex: 0, colKey: 'name' })
}
```

This works in `Grid.ClientSide`. The record is created on the first save (`record.isNew()` is `true` until then). A new record filled in on a form, and shown afterwards: `talxis-frontend-data.md`, "Show a new record in the list". `provider.deleteRecords(ids)` deletes and takes the rows out by itself.

## Use the grid from your code

Keep `grid` from `onReady` in a ref. Inside the grid's own cells and headers `useGrid()` returns it.

| To | Call |
|---|---|
| Sort | `grid.modules.get('sorting').sortColumn('value', true)` (`true` = descending) |
| Open a column's filter panel | `grid.modules.get('filtering').openFilter('stage')` |
| Open groups to a level | `grid.modules.get('grouping').setExpandedLevel(0)` |
| Change a value as the user would | `grid.fields.get(record, 'stage').setValue(3)`: saves when auto save is on. The row redraws by itself |
| Undo the edits of a record | `record.clearChanges()`. The row redraws by itself |
| Load again | `grid.provider.refresh()`. The user is asked first when there are unsaved edits |
| Scroll to a row | `gridApi.ensureNodeVisible(gridApi.getRowNode(recordId), 'middle')` with `grid.services.get('gridApi')` |
| Hear that rows arrived | `grid.events.addEventListener('onDataLoaded', () => …)` |
| Hear edits and saves | On the provider: `onRecordColumnValueChanged(record, columnName, value)`, `onAfterRecordSaved(result)`, `onAfterSaved(results)` |

`modules.get(name)` throws when the grid does not have the module; `modules.find(name)` returns `undefined`. AG Grid's own `gridApi` does not know the provider: a value set with `node.setDataValue()` or an option set with `setGridOption()` is lost. Change values through `grid.fields` and options through hooks.

## Pitfalls

- **"This component must be rendered inside a DatasetControl":** a grid never stands alone; a `DatasetControl.Root` with only a `DatasetControl.Body` is enough.
- **The grid is only 220 px high:** `height='100%'` needs a parent that has a height.
- **A module or a prop does not react to state:** it is read at mount. New `key`, or a hook that reads a ref plus a redraw (`talxis-frontend-grid-customize.md`, "Redraw").
- **`useGrid()` is `undefined`, `useGridModule()` throws:** these work only in what the grid draws. Next to the grid use `onSetup` or `onReady`.
- **`grid.modules.get()` throws in `onSetup`:** modules load after it. Use `grid.modules.observe('editing', editing => …)`.
- **A date typed after a double click is lost:** the calendar has the keyboard then. Let people pick the day, or give the column `oneClickEdit`.
- **A new `modules={[…]}` array on every render is fine**; only the first counts.
