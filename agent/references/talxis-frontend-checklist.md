# Checklist: tick off, add, reorder and delete items

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers the checklist control.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

`Checklist` draws the records of a provider as a to-do list: tick an item off, rename it, drag it to another place, add one in the row at the bottom, delete it after a question. Read this file for one flat list. Tasks under tasks, dates and people's workload: `talxis-frontend-task-grid.md`. A table with sorting and filters: `talxis-frontend-grid.md`.

## A checklist that saves

```tsx
import ReactDOM from 'react-dom'
import { App, Checklist, DatasetControl, sortChecklistProvider } from '@talxis/frontend'
import type { IChecklistFieldMapping, IDatasetControlStore } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, MemoryDataProvider } from '@talxis/frontend/data'
import type { IColumn, IRecord, IRecordSaveOperationResult } from '@talxis/frontend/data'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const items = [
    { itemid: '1', name: 'Sketch the layout', completed: true, duedate: '2027-01-08', stackrank: '0|100000:' },
    { itemid: '2', name: 'Ship the first version', completed: false, duedate: null, stackrank: '0|200000:' },
]

const columns: IColumn[] = [
    { name: 'name', displayName: 'Item', dataType: DataTypes.SingleLineText, visualSizeFactor: 320 },
    { name: 'duedate', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly }, visualSizeFactor: 140 },
    { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
    { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
]

class ItemsProvider extends MemoryDataProvider {
    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        //call your API here; record.isNew() tells a new item from a changed one
        return super.onRecordSave(record)
    }
}

const loadItems = async (): Promise<IDatasetControlStore> => {
    const provider = new ItemsProvider({ dataSource: items, metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'launchitem' }, columns })
    //a delete draws the items in the order they were loaded in, before any dragging
    provider.addEventListener('onAfterRecordsDeleted', () => { provider.refresh() })
    return { provider: sortChecklistProvider(provider, FIELD_MAPPING) }
}

const LaunchChecklist = () => <DatasetControl.Root onLoad={loadItems} height='360px'>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Checklist.Root fieldMapping={FIELD_MAPPING} />
    </DatasetControl.Body>
</DatasetControl.Root>

ReactDOM.render(<App><LaunchChecklist /></App>, document.getElementById('root'))
```

## The three columns

`fieldMapping` names three columns of the provider. All three must exist, or the checklist throws.

| Key | Data type | Drawn as |
|---|---|---|
| `name` | Text | The item, struck through when done |
| `completed` | `TwoOptions` | A round check on the left |
| `stackRank` | Text | Not drawn; it is the order |

Every other column of the provider is an ordinary grid column: a due date, an owner, an estimate. Leave a column out with `isHidden: true`.

**The order is the rank.** Ranks are texts such as `'0|100000:'` that sort between each other, so moving one item changes one record.

- `sortChecklistProvider(provider, FIELD_MAPPING)` sorts by the rank. Call it in `onLoad`, before the provider loads; without it the items come in the wrong order and the console warns.
- Dragging and adding write the rank for you. Your own code makes one with `StackRank.between(previousRank, nextRank)`: leave out the first for the start of the list, the second for the end, both for the first item. An item without a rank comes last.
- Give existing records their ranks once, in their order:

```ts
import { StackRank } from '@talxis/frontend'

const withRanks = <T extends object>(rows: T[]) => {
    let rank: string | undefined
    return rows.map(row => {
        rank = StackRank.between(rank)
        return { ...row, stackrank: rank }
    })
}
```

### Without a rank column

When the items keep the order of a view or a date and nobody moves them, the table needs no rank. Name any column that is not shown under `stackRank`, sort the provider your way, and turn off adding and dragging ("Let people tick, but not rename, add or delete"): then nothing is ever written there. The console still warns that the provider is not sorted by the rank; ignore it.

## Choose what people may do

`Checklist.Root` takes every prop of the grid (`onSetup`, `onReady`, `components`, `stateKey`, …: `talxis-frontend-grid.md`, "Props") and `fieldMapping`. `modules` decides what people may do. It is read once, as is `fieldMapping`.

| `modules` | Result |
|---|---|
| left out | `[createEditingModule({ enableAutoSave: true })]`: every change is saved at once |
| `[createEditingModule()]` | Changes wait for **Save** (`<DatasetControl.Ribbon enableSave enableDiscard />`) or `provider.save()`. Deleting is still immediate |
| `[]` | Read-only: no ticking, adding, moving or deleting |
| `[createEditingModule({ enableAutoSave: true }), createAggregationModule()]` | Also a totals row, for example for estimates |

- Passing `modules` replaces the default, so list the editing module again.
- Leave out the sorting, filtering and grouping modules: another order hides the rank and breaks dragging. `createCellRangeSelectionModule` stops dragging too.
- Unlike the grid, the checklist does not shade every other row and draws option sets as coloured tags. `enableZebra` and `enableOptionSetColors` change that.
- The list shows the provider's current page, and a new item goes after the last row of it. For long lists raise the page size (`talxis-frontend-dataset-control.md`).

## Show a refused save

**A checklist does not show that a save was refused**: it hides the grid's status cell. The item keeps the change, unsaved, and the user believes it is saved. List the reasons above the items, in the `<DatasetControl.Notifications />` of the example: copy `reportRefusedSaves` from `talxis-frontend-dataset-control.md`, "Where failures show", and pass it as `onSetup` of `DatasetControl.Root`.

With `createRowSelectionModule({ mode: 'multiple' })` in `modules` the checkbox cell reports the save, as in the grid. How to refuse a save: `talxis-frontend-data.md`, "Saving".

**Require only the name.** The bottom row accepts an item as soon as it has a name. When another column has `RequiredLevel` 1 or 2, the new item stands in the list unsaved, with a red icon there, until the user fills it in.

## Change how it looks and behaves

The checklist is a grid, so everything in `talxis-frontend-grid-customize.md` works in its `onSetup`. It adds the module `'checklist'`:

| `grid.modules.get('checklist')` | |
|---|---|
| `isItem(record)` | `false` for the "Add an item" row and the totals row |
| `isCompleted(record)` | Whether the item is ticked off |
| `getFieldMapping()` | |

It loads last. In `onSetup` use `grid.modules.find('checklist')` inside a hook, or `grid.modules.observe('checklist', …)`.

### Colour overdue items, lock finished ones, add a button

```ts
import type { IGrid } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'

const onSetup = (grid: IGrid) => {
    const isOpenItem = (record: IRecord) => {
        const checklist = grid.modules.find('checklist')
        return !!checklist?.isItem(record) && !checklist.isCompleted(record)
    }
    grid.cells.hooks.theme.add((builder, { record, columnName, value }) => {
        if (columnName === 'duedate' && value && isOpenItem(record) && new Date(value as string) < new Date()) {
            builder.tint(grid.fluentTheme.palette.red)
        }
    })
    grid.cells.hooks.commands.add((result, { record, columnName }) => {
        if (columnName === 'duedate' && isOpenItem(record)) {
            result.commands.push({ key: 'clear', text: 'No date', iconName: 'Clear', iconOnly: true, onExecute: () => { grid.fields.get(record, 'duedate').setValue(null) } })
        }
    })
    grid.modules.observe('editing', editing => {
        editing.locks.hooks.cell.add((result, { record, columnName }) => {
            if (columnName === 'name' && grid.modules.find('checklist')?.isCompleted(record)) {
                result.isLocked = true
            }
        })
    })
}
```

### Let people tick, but not rename, add or delete

```tsx
import { Checklist } from '@talxis/frontend'
import type { IGrid } from '@talxis/frontend'

const NO_ROWS: never[] = []

const allowOnlyTicking = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        const deleteIndex = columnDefs.findIndex(columnDef => columnDef.colId === 'checkListDelete')
        if (deleteIndex !== -1) {
            columnDefs.splice(deleteIndex, 1)
        }
        for (const columnDef of columnDefs) {
            columnDef.editable = false
        }
    })
    grid.hooks.agGridOptions.add(result => {
        result.options.pinnedBottomRowData = NO_ROWS
        result.options.rowDragManaged = false
        result.options.rowDragEntireRow = false
    })
}

const TickOnly = () => <Checklist.Root fieldMapping={FIELD_MAPPING} onSetup={allowOnlyTicking} />
```

`editable` does not concern the check, which is a button of its own. `pinnedBottomRowData` also holds the totals row; do not empty it in a list with `createAggregationModule()`.

### Draw the check or the name another way

```tsx
import type { ComponentProps } from 'react'
import { css, Icon, mergeStyles } from '@fluentui/react'
import { Checklist } from '@talxis/frontend'
import type { IGrid } from '@talxis/frontend'

const fadedClassName = mergeStyles({ opacity: 0.5 })

const checkComponents: ComponentProps<typeof Checklist.CompletionCell>['components'] = {
    checkbox: { onRenderCheck: props => <Icon iconName={props.checked ? 'FavoriteStarFill' : 'FavoriteStar'} className={props.className} /> },
}
const nameComponents: ComponentProps<typeof Checklist.NameCell>['components'] = {
    name: { onRender: props => <Checklist.Ui.NameCell.Box {...props} className={css(props.className, props.isCompleted && fadedClassName)} /> },
}

const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        for (const columnDef of columnDefs) {
            if (columnDef.colId === FIELD_MAPPING.completed) {
                columnDef.cellRendererParams = { ...columnDef.cellRendererParams, components: checkComponents }
            }
            if (columnDef.colId === FIELD_MAPPING.name) {
                columnDef.cellRendererParams = { ...columnDef.cellRendererParams, components: nameComponents }
            }
        }
    })
}
```

Both cells also take every slot of a grid cell. `checkbox.onRender` replaces the whole button and gets `{ className, checked, disabled, ariaLabel, title, onToggle, children }`.

### Open an item in a panel

Make the name a link with `isPrimary: true` on its `IColumn`, then handle `grid.hooks.openRecord` (`talxis-frontend-grid.md`, "Open a record"). A form in the panel can edit the same record: `talxis-frontend-form.md`.

### Change the texts

```tsx
import { Checklist, LabelsProvider } from '@talxis/frontend'

const Steps = () => <LabelsProvider labels={{ 'checklist.newItemPlaceholder': 'New step...', 'checklist.markItemFinished': 'Step is done' }}>
    <Checklist.Root fieldMapping={FIELD_MAPPING} />
</LabelsProvider>
```

The other keys are `checklist.deleteItem` and `checklist.confirmDialog.deleteItem.text`. Languages: `talxis-frontend-localization.md`.

## A checklist over a subgrid, in a PCF

`Checklist.Root` goes where the grid would be in a PCF over a view's records (`talxis-frontend-pcf-dataset.md`); host, manifest and saving work as described there, and it needs no AG Grid licence.

```tsx
import * as React from 'react'
import { Checklist, createEditingModule, createPcfBoundDatasetFrame, PcfBoundDatasetLayout, usePcfContext } from '@talxis/frontend'
import type { IChecklistFieldMapping, IDatasetControl } from '@talxis/frontend'
//the function of "Let people tick, but not rename, add or delete"
import { allowOnlyTicking } from './allowOnlyTicking'

//the points stay in the view's order, so the rank is a column nobody sees and nothing writes
const FIELD_MAPPING: IChecklistFieldMapping = { name: 'contoso_name', completed: 'contoso_isdone', stackRank: 'contoso_iscritical' }

const Points = () => {
    const isReadOnly = usePcfContext().mode.isControlDisabled
    //modules are read once, so another key mounts the list again
    return <Checklist.Root key={String(isReadOnly)} fieldMapping={FIELD_MAPPING} onSetup={allowOnlyTicking}
        modules={isReadOnly ? [] : [createEditingModule({ enableAutoSave: true })]} />
}

//a subgrid's page would cut the list
const loadAllRecords = (control: IDatasetControl) => {
    control.services.observe('provider', provider => {
        provider.addEventListener('onBeforeFirstDataLoaded', () => provider.getPaging().setPageSize(5000))
    })
}

export const PointsFrame = createPcfBoundDatasetFrame('points', props => <PcfBoundDatasetLayout {...props}><Points /></PcfBoundDatasetLayout>, { onSetup: loadAllRecords })
```

- In `index.ts`: `super({ frame: { component: PointsFrame }, onConfigureControl: () => ({ name: 'checklist' }) })`.
- The three columns must be loaded, or the checklist throws: `talxis-frontend-pcf-dataset.md`, "Load what the view does not have".
- A property of your manifest, such as a yes/no column that closes the list, is in `usePcfContext().parameters`. Put it into the `key` too when it changes the modules.

## Use the check outside the list

`Checklist.Ui.CompletionCheckbox` is the round check alone: `{ isChecked, label, onToggle, disabled? }`. `Checklist.Ui.NameCell` is a name that is struck through: `{ isCompleted, children }`.

## Pitfalls

- **Dragged items jump back when one is deleted:** refresh the provider after a delete, as `loadItems` above does. The ranks themselves are saved.
- **`completed` reads back as text:** `record.getValue('completed')` is `'1'` or `'0'`, and both are truthy. Use `isCompleted(record)` or compare with `'1'`.
- **Two items with the same rank** keep no fixed order, and dropping an item between them does not work. Give every record its own rank.
- **Ticks are gone after a remount:** `onLoad` runs again. Keep the rows outside the component, as `items` above, or load them from your API.
