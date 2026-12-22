# Change how the grid looks and behaves

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers changing the grid: cell renderers and editors, colours, buttons in rows, locks, validation, slots, AG Grid options and grid modules.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

Read this file when the grid from `talxis-frontend-grid.md` works and has to look or behave differently. Props, columns, editing, selection, totals and the licence are in that file. How hooks, slots and modules work in every control: `talxis-frontend-extending.md`.

## Find the right place

| To | Use | Section |
|---|---|---|
| Colour a cell or a whole row | `grid.cells.hooks.theme` | "Colour cells and rows" |
| Change the placeholder, put an icon beside the value | `grid.cells.hooks.control` | "Placeholder and icons" |
| Draw a column's value your own way: a bar, a badge, two lines | the `columnControl` slot | "Draw a value your own way" |
| Add a column no field stands behind: a computed value, buttons | `grid.columns.createUnboundColDef` | "Add a column of your own" |
| Buttons on the row the user is at | `grid.cells.hooks.commands` | "Put buttons into rows" |
| Pin, align, wrap, rename, hide a column | `grid.columns.hooks.definitions` | "Change a column" |
| Another input for a column | the `columnControl` slot of `cellEditorParams` | "Replace an editor" |
| Lock rows or cells by a rule | `editing.locks.hooks` | "Lock rows and cells" |
| Refuse a value | `grid.validation.hooks.result` | "Check values" |
| Taller rows | `rowHeight`, `autoHeight`, `grid.rows.hooks.height` | "Row height" |
| An icon in a header, more in the column menu | `grid.columns.headers.hooks` | "Change a header" |
| Keep rows from being selected | `rowSelection.hooks.selectRecords` | "Limit what can be selected" |
| Open records in your own panel | `grid.hooks.openRecord` | `talxis-frontend-grid.md`, "Open a record" |
| Another empty state, error row, checkbox, any drawn piece | `components` | "Replace a piece the grid draws" |
| Borders, fonts, header colours, an AG Grid option | `grid.theme.hooks`, `grid.hooks.agGridOptions` | "Set AG Grid options" |
| The same change in several grids, with its own state or bar | a module | "Write a module" |

## One grid with the usual changes

Hooks are added in `onSetup`, slots on the column definition.

```tsx
import { createEditingModule, Field, Grid, useGridField, usePcfContext, useTheme } from '@talxis/frontend'
import type { IGrid, IGridCellRendererComponents } from '@talxis/frontend'

const CLOSED = 4

const Progress = () => {
    const theme = useTheme()
    const { formatting } = usePcfContext()
    const percent = Number(useGridField()?.getValue() ?? 0)
    return <div style={{ alignSelf: 'center', padding: '0 9px' }}>
        <Field.Progress percent={percent} text={formatting.formatPercent(percent / 100, 0)} color={percent === 100 ? theme.semanticColors.successIcon : undefined} />
    </div>
}

const progressComponents: IGridCellRendererComponents = { columnControl: { onRender: () => <Progress /> } }

const setUpDeals = (grid: IGrid) => {
    const { palette } = grid.fluentTheme

    grid.columns.hooks.definitions.add(columnDefs => {
        for (const columnDef of columnDefs) {
            if (columnDef.colId === 'progress') {
                columnDef.cellRendererParams = { ...columnDef.cellRendererParams, components: progressComponents }
            }
        }
    })

    grid.cells.hooks.theme.add((builder, { record, columnName, row, value }) => {
        if (row !== 'record') {
            return
        }
        if (Number(record.getValue('stage')) === CLOSED) {
            builder.tint(palette.green)
        }
        if (columnName === 'closedate' && value && new Date(value as string) < new Date()) {
            builder.tint(palette.red, 'strong')
        }
    })

    grid.modules.observe('editing', editing => {
        editing.locks.hooks.row.add((result, { record }) => {
            if (Number(record.getValue('stage')) === CLOSED) {
                result.isLocked = true
            }
        })
    })
}

export const DealsGrid = () => <Grid.ClientSide onSetup={setUpDeals} modules={[createEditingModule()]} />
```

## What holds for every hook

- `x.hooks.<thing>.add(hook)` returns the function that removes the hook. Hooks added in `onSetup` go with the grid.
- A hook **changes its first argument** and returns nothing.
- Your hook runs after the library's own, so what you set wins. `add(hook, priority)` with a lower number runs earlier.
- Hooks of a module do not exist in `onSetup`: use `grid.modules.observe('editing', editing => …)`.
- **Check `row === 'record'` in cell hooks.** Group rows and the totals row go through the same hooks, and `record.getValue()` gives `null` there.
- Cell hooks get `{ record, columnName, row, value, formattedValue }`. `value` is what this cell shows: the record's value, the group's or the total, `undefined` where nothing is shown. Colour a cell for its value from `value`, not from the record.
- They run for every cell on every draw: compare values, load nothing.

## Colour cells and rows

`grid.cells.hooks.theme` gives you the theme builder of one cell. Everything in the cell, links and editors too, takes its colours from it, in light and in dark.

- `builder.tint(hue, strength)`: `'subtle'` (default) for rows, `'strong'` for a cell, `'solid'` for a filled cell with readable text. Take the hue from `grid.fluentTheme.palette`.
- The same tint for every column colours the whole row. When several hooks tint a cell, the last one is on top.
- Bold text: `builder.edit('closed', theme => { theme.fonts.medium.fontWeight = 600 })`. The result is cached under the key: another edit needs another key.
- A CSS colour on the row does not show: the cells paint over it. `grid.rows.addRowClass(className, ({ record }) => boolean)` is for other styles, such as opacity.

## Placeholder and icons

`grid.cells.hooks.control` changes what a cell's control is given:

```ts
const onSetup = (grid: IGrid) => {
    grid.cells.hooks.control.add((result, { columnName, row, value, takesInput }) => {
        if (row !== 'record' || takesInput) {
            return
        }
        const { parameters } = result.control
        if (columnName === 'closedate') {
            parameters.Placeholder = { raw: 'Not planned' }
        }
        if (columnName === 'value' && Number(value) < 1000) {
            parameters.PrefixIcon = { raw: { iconName: 'Warning', title: 'Under 1,000' } }
        }
    })
}
```

An empty value shows `---`. `takesInput` is `true` when the cell is drawing its editor. Other parameters: `SuffixIcon`, `EnableNavigation`, `EnableOptionSetColors`, `IsMultiline`.

## Draw a value your own way

Fill the `columnControl` slot, as `Progress` does above. Around your content the grid still draws the lock, the commands, the validation mark and, on edit, the editor. Do not set `cellRenderer` on a column of the provider: it throws all of that away.

- `onRender(props, defaultRender)`: `defaultRender(props)` draws the usual value, so you can replace it for some rows only. In a `oneClickEdit` column it is the input: call it when `props.parameters.CellType.raw === 'editor'`.
- In your component read `useGridField()` (`getValue()`, `getFormattedValue()`, `setValue()`), `useGridCell()` (`getRecord()`, `isLocked()`, `getAlignment()`) and `useGrid()`.
- `useTheme()` in a cell is the **cell's** theme, tint included. Take text and background from it.
- **Fit the row:** a row is 42 px high and the cell cuts off the rest. Your element is stretched to the whole cell, so give it `alignSelf: 'center'` and `padding: '0 9px'`, which lines it up with the values above and below. Two lines of text need `rowHeight` 52 or more.
- Ready pieces: `Field.Progress { percent, text, color? }`, `Field.OptionSet { label, color? }` for a coloured tag, `Grid.Ui.ValueRenderer { value: { type: 'text', text }, alignment }` for text as the grid draws it.

```tsx
const stageComponents: IGridCellRendererComponents = {
    columnControl: {
        onRender: (props, defaultRender) => {
            const record = props.parameters.Record.raw
            return Number(record.getValue('probability')) === 100
                ? <div style={{ alignSelf: 'center', padding: '0 9px' }}><Field.OptionSet label='Won' /></div>
                : defaultRender(props)
        },
    },
}
```

## Add a column of your own

For a value computed from the record, push an unbound column. Its cell must be drawn inside `Grid.Cell.Root`, and it is drawn in group rows and the totals row too, so leave those out:

```tsx
import { Grid, useGrid, useGridCell, usePcfContext } from '@talxis/frontend'
import type { IGrid, IGridCellParams } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'

const getWeighted = (record: IRecord) => Number(record.getValue('value')) * Number(record.getValue('probability')) / 100

const Weighted = () => {
    const { formatting } = usePcfContext()
    const text = formatting.formatCurrency(getWeighted(useGridCell().getRecord()))
    return <Grid.Ui.ValueRenderer value={{ type: 'text', text }} alignment='right' />
}

const WeightedCell = (props: IGridCellParams) => {
    const isGroupRow = useGrid().modules.find('grouping')?.isGroupRow(props.node)
    return <Grid.Cell.Root {...props}>
        <Grid.Cell.Control>
            {props.node.rowPinned || isGroupRow ? null : <Weighted />}
        </Grid.Cell.Control>
    </Grid.Cell.Root>
}

const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        columnDefs.push(grid.columns.createUnboundColDef({
            colId: 'weighted',
            headerName: 'Weighted',
            initialWidth: 140,
            cellRenderer: WeightedCell,
            context: { alignment: 'right' },
        }))
    })
}
```

The provider does not know this column, so it cannot be sorted, filtered or totalled. When people need that, make it a real column whose value your provider fills in (`talxis-frontend-data.md`).

## Put buttons into rows

`grid.cells.hooks.commands` puts buttons at the end of a cell. They show **only on the row that is hovered, focused or selected**, and what does not fit goes into a "…" menu.

```ts
const onSetup = (grid: IGrid) => {
    grid.cells.hooks.commands.add((result, { record, columnName, row }) => {
        if (row !== 'record' || columnName !== 'name') {
            return
        }
        result.commands.push({
            key: 'win',
            text: 'Mark as won',
            iconName: 'Trophy2',
            iconOnly: true,
            disabled: Number(record.getValue('stage')) === 4,
            onExecute: () => { grid.fields.get(record, 'stage').setValue(4) },
        })
        result.overflowCommands.push({
            key: 'delete',
            text: 'Delete',
            iconName: 'Delete',
            destructive: true,
            onExecute: () => { grid.provider.deleteRecords([record.getRecordId()]) },
        })
    })
}
```

A command also takes `iconUrl`, `title`, `checked` and `commands`, a submenu. `grid.fields.get(…).setValue()` saves when auto save is on; `record.setValue()` never does. `deleteRecords` does not ask first: confirm with `grid.pcfContext.navigation.openConfirmDialog`.

For a button that is **always visible**, add a column of your own. `suppressMouseEventHandling` keeps a click on the button from also selecting or opening the row:

```tsx
const CallButton = () => {
    const record = useGridCell().getRecord()
    return <IconButton iconProps={{ iconName: 'Phone' }} title='Call' href={`tel:${record.getValue('phone')}`} />
}

const CallCell = (props: IGridCellParams) => <Grid.Cell.Root {...props}>
    {props.node.rowPinned ? null : <CallButton />}
</Grid.Cell.Root>

const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        columnDefs.push(grid.columns.createUnboundColDef({
            colId: 'call',
            width: 48,
            pinned: 'right',
            resizable: false,
            cellRenderer: CallCell,
            cellRendererParams: { suppressMouseEventHandling: () => true },
        }))
    })
}
```

## Change a column

`grid.columns.hooks.definitions.add(columnDefs => …)` gets AG Grid's `ColDef[]`, one per visible column, with `colId` = the column's `name`. Change, push or remove entries. It runs on every load.

| On the definition | Effect |
|---|---|
| `pinned: 'left' \| 'right'` | Stays while the rest scrolls |
| `width`, `minWidth`, `maxWidth`, `resizable` | Width: `talxis-frontend-grid.md`, "Set the widths" |
| `autoHeight: true` | Wraps the text and makes the row as tall as it needs |
| `editable: false` | Read-only without a lock |
| `sortable: false`, `suppressMovable: true` | No sorting, no dragging of the column |
| `headerName`, `headerTooltip` | Header text |
| `context: { ...columnDef.context, … }` | The library's keys: `alignment`, `isPrimary` (link to the record), `oneClickEdit`, `isRowResizable`, `control` |
| `cellRendererParams.components`, `cellEditorParams.components`, `headerComponentParams.components` | Slots of the cell, the editor and the header |

- Always spread the old `context` and `…Params`.
- Status, lock, checkbox and group columns are in the list too: `RECORD_SAVE_COLUMN_KEY`, `RECORD_LOCK_COLUMN_KEY`, `SELECTION_COLUMN_KEY`, `GROUP_EXPANSION_COLUMN_KEY`.
- To change columns while the grid is shown use the provider: `grid.columns.updateColumns(column => ({ ...column, isHidden: column.name === 'notes' }))`, then `grid.provider.refresh()`.
- To draw or edit a column with a PCF control the page can load: `context: { ...columnDef.context, control: { renderer: { name: 'contoso_Contoso.Rating' }, editor: { name: 'contoso_Contoso.Rating' } } }`.

## Replace an editor

Fill the `columnControl` slot of `cellEditorParams`. Write with `useGridField().setValue()`, close with `finish`. This one picks an owner without Dataverse:

```tsx
import React from 'react'
import { Dropdown } from '@fluentui/react'
import type { IDropdown, IDropdownOption } from '@fluentui/react'
import { useGridCell, useGridField, useGridModule } from '@talxis/frontend'
import type { IGrid } from '@talxis/frontend'

const OWNERS = [{ id: 'u1', name: 'Alex Novak' }, { id: 'u2', name: 'Kim Berger' }]

const OwnerEditor = () => {
    const cell = useGridCell()
    const field = useGridField()
    const editing = useGridModule('editing')
    const dropdownRef = React.useRef<IDropdown>(null)

    React.useEffect(() => dropdownRef.current?.focus(true), [])

    const onChange = (_event: unknown, option?: IDropdownOption) => {
        field?.setValue(option ? [{ id: { guid: String(option.key) }, name: option.text, etn: 'systemuser' }] : null)
        editing.finish(cell)
    }

    return <Dropdown
        componentRef={dropdownRef}
        options={OWNERS.map(owner => ({ key: owner.id, text: owner.name }))}
        selectedKey={field?.getValue()?.[0]?.id.guid ?? null}
        onChange={onChange} />
}

const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        const owner = columnDefs.find(columnDef => columnDef.colId === 'ownerid')
        if (owner) {
            owner.cellEditorParams = { ...owner.cellEditorParams, components: { columnControl: { onRender: () => <OwnerEditor /> } } }
        }
    })
}
```

- With auto save each `setValue` is a save: keep typed text in state and call it on blur.
- Values must have the shape of the column's data type (`talxis-frontend-records.md`).
- To only change how the standard editor behaves, set its parameters in `grid.cells.hooks.control` when `takesInput` is `true`. The parameters are those of the field control (`talxis-frontend-fields.md`).

## Lock rows and cells

Needs the editing module. How to make a whole column read-only, and what each kind of lock looks like: `talxis-frontend-grid.md`, "Make cells read-only".

```ts
const lockClosedDeals = (grid: IGrid) => grid.modules.observe('editing', editing => {
    const isClosed = (record: IRecord) => Number(record.getValue('stage')) === 4

    editing.locks.hooks.row.add((result, { record }) => {
        if (isClosed(record)) {
            result.isLocked = true
        }
    })
    //a closed deal can still be reopened
    editing.locks.hooks.cell.add((result, { record, columnName }) => {
        if (columnName === 'stage' && isClosed(record)) {
            result.isLocked = false
        }
    })
})
```

- The `cell` hook has the last word and starts from what the column and the row say. To open a cell in a locked row or column, use the `cell` hook.
- A rule that reads the record follows its edits by itself. A rule that reads anything else needs a redraw, see "Redraw".
- Your own button asks `editing.locks.isCellLocked(record, columnName)` before it writes.
- To keep a cell lock but draw no padlock: `cellRendererParams: { components: { lockIcon: { onRender: () => null } } }` on the column.

## Check values

```ts
const onSetup = (grid: IGrid) => {
    grid.validation.hooks.result.add((result, { record, columnName }) => {
        const value = record.getValue(columnName)
        if (columnName === 'discount' && record.isDirty(columnName) && Number(value) > 20) {
            result.error = true
            result.errorMessage = 'At most 20 %.'
        }
        //text not read as a date, such as 12/29/26, would be sent as it is
        if (typeof value === 'string' && grid.provider.getColumnsMap()[columnName]?.dataType.startsWith('DateAndTime')) {
            result.error = true
            result.errorMessage = 'Write the date in full, with a four-digit year.'
        }
    })
}
```

- The cell shows the message on a red icon, and the record is not saved until the value is right.
- The hook runs for **every** value, loaded ones too, in every column, hidden ones too. Test `record.isDirty(columnName)` when only new values matter. An old record that breaks the rule cannot be saved at all otherwise.
- Rules only the server knows: refuse the save (`talxis-frontend-data.md`, "Saving").
- The hook replaces the `setValidationExpression` of every column of the grid's records. Use one or the other.

## Row height

- All rows and the header: `rowHeight` on the grid.
- As tall as the text needs: `autoHeight: true` on the definition of the column.
- By a rule:

```ts
const onSetup = (grid: IGrid) => {
    grid.rows.hooks.height.add((result, { record }) => {
        if (record.getValue('notes')) {
            result.height = 72
        }
    })
}
```

A height the user dragged wins. `grid.rows.setRowHeight(record, 90)` sets one row from code.

## Change a header

```tsx
const onSetup = (grid: IGrid) => {
    const { headers } = grid.columns
    headers.hooks.adornments.add((adornments, header) => {
        if (header.getColDef().colId === 'discount') {
            adornments.push({ key: 'limit', placement: 'suffix', title: 'At most 20 %', onRender: () => <Icon iconName='Info' /> })
        }
    })
    headers.hooks.menuSections.add((sections, header) => {
        if (header.getColDef().colId === 'closedate') {
            sections.push({
                key: 'quick',
                title: 'Quick filters',
                commands: [{ key: 'all', text: 'Show all', onExecute: () => { grid.modules.get('filtering').removeColumnFilter('closedate', true) } }],
            })
        }
    })
}
```

`headers.hooks.theme.add((builder, header) => …)` colours a header. The library's own entries can be changed or removed by `key`: menu sections `'sorting'`, `'filtering'`, `'grouping'`, `'aggregation'`; adornments `'lock'`, `'sort'`, `'filter'`, `'total'`, `'grouping'`.

## Limit what can be selected

```ts
const onSetup = (grid: IGrid) => grid.modules.observe('rowSelection', rowSelection => {
    rowSelection.hooks.selectRecords.add((selection, { provider }) => {
        const records = provider.getRecordsMap()
        selection.recordIds = selection.recordIds.filter(id => Number(records[id]?.getValue('stage')) !== 4)
    })
})
```

`selection.isCancelled = true` keeps the old selection. The hook may be `async`. `provider.setSelectedRecordIds()` does not run it.

## Replace a piece the grid draws

A slot gets everything it needs in its props, `className` included; keep that class and the piece sits where the original did.

```tsx
import { Grid } from '@talxis/frontend'
import type { IGridComponents } from '@talxis/frontend'

const components: IGridComponents = {
    overlays: { emptyState: { onRenderText: props => <span className={props.className}>No open deals. Enjoy the silence.</span> } },
}

const DealsGrid = () => <Grid.ClientSide components={components} />
```

| Where | Slots |
|---|---|
| Grid `components` | `overlays.emptyState`: `onRender`, `onRenderIcon`, `onRenderText`. `rows.loading`: `onRender`. `rows.error`: `onRender({ className, message })` |
| `cellRendererParams.components` (type `IGridCellRendererComponents`) | `columnControl.onRender(props, defaultRender)`, `lockIcon.onRender({ className, message })`, `fieldError`: `onRenderOutline`, `onRenderIcon({ className, message })`, `commands`: `onRender`, `onRenderCommandBar`, `loading`, `control`, `container`: `onRender` |
| `cellEditorParams.components` | `columnControl`, `control`, `loading`, `container` |
| `headerComponentParams.components` | `label.onRender({ className, text })`, `button.onRender({ className, title, children, onOpenMenu })`, `prefix`, `suffix`, `content`, `requiredMarker`, `menu`, `container` |
| `createSortingModule({ components })` | `sortIcon.onRenderIcon({ descending })` |
| `createFilteringModule({ components })` | `filterIcon.onRenderIcon()`, `filterCallout` |
| `createGroupingModule({ components })` | `groupingIcon.onRenderIcon()`, `groupCell`: `toggle`, `count.onRender({ className, count })`, `columnControl`, `commands` |
| `createAggregationModule({ components })` | `totalCell`: `totalValue`: `onRenderLabel({ className, text })`, `onRenderValue`; `aggregateCell`: `columnControl`, `commands` |
| `cellRendererParams.components` of `RECORD_SAVE_COLUMN_KEY` (with row selection of `SELECTION_COLUMN_KEY`) | `indicator.onRenderStatus({ className, state, onToggleErrors })` with `state` `'saving'`, `'succeeded'` or `'failed'`; `errorCallout`; on the checkbox column also `checkbox.onRenderCheckbox` |

To change only a text, override its label: `talxis-frontend-localization.md`.

## Set AG Grid options

The grid is AG Grid 36. Set its options in a hook; `gridApi.setGridOption()` is overwritten at the next refresh.

```ts
const onSetup = (grid: IGrid) => {
    grid.hooks.agGridOptions.add(result => {
        result.options.suppressMovableColumns = true
    })
    grid.theme.hooks.agTheme.add((result, fluentTheme) => {
        result.theme = result.theme.withParams({ headerBackgroundColor: fluentTheme.palette.neutralLighter })
    })
}
```

- `grid.theme.hooks.styles.add(result => { result.styles.push({ … }) })` adds styles to the grid's own element.
- Options AG Grid reads only at start go into `grid.hooks.agGridInitialOptions`.
- Create objects and functions **outside** the hook: a new object is applied again at every refresh.
- Do not set `columnDefs`, `rowData`, `getRowId`, `rowSelection` or the row model: they are the library's.
- An option that needs an AG Grid module the library does not load logs *"… is not registered"*. List that module in `agGridModules` of a grid module of yours.

## Redraw

A change of the record draws its cells again by itself: an edit, `record.setValue()`, `record.clearChanges()`, `provider.clearChanges()`, a save. **Do not call `render` for these.** Call one of these when a hook or slot reads something *else*, such as a ref, React state or loaded data:

| What changed | Call |
|---|---|
| Colour, parameters, commands, a cell lock, a validation rule | `grid.cells.render()`, or fewer: `grid.cells.render({ columnNames: ['stage'], recordIds: [id] })` |
| A row lock | `grid.cells.render()` and `grid.provider.refresh()` |
| A definitions hook, a column lock | `grid.provider.refresh()` |
| The rule of a row class | `grid.rows.refreshRowClasses(records)` |
| A header icon or colour | `grid.columns.headers.render()` |
| The rule of a row height | `grid.services.get('gridApi').resetRowHeights()` |
| An AG Grid option | `grid.refreshAgGridOptions()` |
| AG Grid theme, styles, start options, module parameters | a new `key` on the grid |

`provider.refresh()` loads again and asks first when there are unsaved edits.

```tsx
const DealsGrid = (props: { highlightedOwner?: string }) => {
    const gridRef = React.useRef<IGrid>()
    const ownerRef = React.useRef(props.highlightedOwner)
    ownerRef.current = props.highlightedOwner

    React.useEffect(() => gridRef.current?.cells.render(), [props.highlightedOwner])

    const onSetup = (grid: IGrid) => {
        grid.cells.hooks.theme.add((builder, { record, row }) => {
            if (row === 'record' && ownerRef.current && record.getValue('owner') === ownerRef.current) {
                builder.tint(grid.fluentTheme.palette.themePrimary)
            }
        })
    }
    return <Grid.ClientSide onSetup={onSetup} onReady={grid => { gridRef.current = grid }} />
}
```

## Write a module

`onSetup` is enough for one grid. Write a module when several grids share the change, or when it has state, methods or something of its own to draw. This one shows a bar under the rows while there are unsaved edits:

```tsx
import { MessageBar } from '@fluentui/react'
import { useEventEmitter, useGrid, useGridModule, useRerender } from '@talxis/frontend'
import type { IGridModule } from '@talxis/frontend'
import type { IDataProviderEventListeners } from '@talxis/frontend/data'

export interface IUnsavedChanges {
    getCount(): number
}

declare module '@talxis/frontend' {
    interface IGridModuleMap {
        unsavedChanges: IUnsavedChanges
    }
}

const REDRAWN_ON: (keyof IDataProviderEventListeners)[] = ['onRecordColumnValueChanged', 'onAfterRecordSaved', 'onNewDataLoaded']

const UnsavedChangesBar = () => {
    const count = useGridModule('unsavedChanges').getCount()
    const { rerender } = useRerender()
    useEventEmitter<IDataProviderEventListeners>(useGrid().provider, REDRAWN_ON, rerender)
    return count === 0 ? null : <MessageBar>{count} deals are not saved yet.</MessageBar>
}

export const createUnsavedChangesModule = (): IGridModule<'unsavedChanges'> => ({
    name: 'unsavedChanges',
    onLoad: grid => {
        grid.hooks.surfaces.add(surfaces => {
            surfaces.push({ key: 'unsavedChanges', onRender: () => <UnsavedChangesBar /> })
        })
        return { getCount: () => grid.provider.getDirtyRecordIds().length }
    },
})
```

Use it like the built-in ones: `modules={[createEditingModule(), createUnsavedChangesModule()]}`, then `grid.modules.get('unsavedChanges').getCount()`.

- The `declare module` block gives the name its type; the file needs at least one `import` or `export`. A module that returns nothing is declared as `void`.
- `onLoad(grid, { signal })` runs on every mount, may be `async`, and the rows wait for it. When it throws, the grid shows an error with **Try again**. `signal` aborts when the grid goes: pass it to `fetch`.
- AG Grid does not exist yet in `onLoad`: `grid.services.observe('gridApi', gridApi => …)`. The function you return there runs when it goes.
- Another module: `grid.modules.observe('editing', …)`. With `priority: 1` your module loads after the built-in ones and may use `get`.
- Listeners on the grid and its parts end with the grid. Listeners on the provider and timers do not: add them in that `observe` and remove them in the function it returns, or in `onDestroy(instance)`.
- For a parameter that changes take a function: `createXModule({ getOwner: () => ownerRef.current })`.
