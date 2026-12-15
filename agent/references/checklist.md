# Checklist

`Checklist` is a `Grid.ClientSide` that draws an ordinary `IDataProvider` as a to-do list: tick items off, rename them, drag to reorder, add from a row pinned at the bottom, delete with a confirm. It goes in a `DatasetControl.Body`, reads three columns named by `fieldMapping` (name, rank, completed), and saves through the provider (auto-save by default). It is a different control from the task-grid's task checklist module (`createTaskChecklistModule`, see `task-grid.md`), which only counts items per task.

## Imports

```ts
import { Checklist, DatasetControl, sortChecklistProvider, StackRank, createEditingModule, CHECKLIST_LABELS, LabelsProvider } from '@talxis/base-controls'
import type { IChecklistProps, IChecklistFieldMapping, IChecklistGridModule, IChecklist, IGrid } from '@talxis/base-controls'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'
import type { IRecord, IRecordSaveOperationResult } from '@talxis/base-controls/data'
import { css, Icon, mergeStyles } from '@fluentui/react'
```

## Minimal usage

```tsx
import React from 'react'
import ReactDOM from 'react-dom'
import { App, Checklist, DatasetControl, IChecklistFieldMapping, sortChecklistProvider } from '@talxis/base-controls'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

//one provider for the page, so ticks and new items survive a remount
const provider = new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'Sketch the layout', completed: true, stackrank: '0|100000:' },
        { itemid: '2', name: 'Ship the first version', completed: false, stackrank: '0|200000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'launchitem' },
    columns: [
        { name: 'name', displayName: 'Item', dataType: DataTypes.SingleLineText },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
    ],
})

const LaunchChecklist = () => <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })} height='360px'>
    <DatasetControl.Body>
        <Checklist.Root fieldMapping={FIELD_MAPPING} />
    </DatasetControl.Body>
</DatasetControl.Root>

ReactDOM.render(<App><LaunchChecklist /></App>, document.getElementById('root'))
```

## API

### `Checklist` (`IChecklistProps`)

Every Grid prop (`onSetup`, `onReady`, `stateKey`, `components`, `height`…; see `grid.md`) except `modules`, plus:

| Prop | Type | Default | Notes |
|---|---|---|---|
| `fieldMapping` | `IChecklistFieldMapping` | required | `{ name, stackRank, completed }` column names. Read once at mount |
| `modules` | `IChecklistGridModule[]` | `[createEditingModule({ enableAutoSave: true })]` | Grid modules except `rowModel` and `checklist`. Read once at mount. Without an `editing` module the list is read-only |

The checklist always draws with `enableZebra={false}` and `enableOptionSetColors`, and appends its own grid module `'checklist'` (load `priority` 100, after the others; AG Grid row dragging and pinned rows).

`IChecklistFieldMapping`:

| Key | Column | Drawn as |
|---|---|---|
| `name` | Text label | Name cell (`Checklist.NameCell`), struck through when done |
| `stackRank` | Text rank (`'0\|100000:'`) | Hidden; the order |
| `completed` | Two options (boolean) | Round check pinned left (`Checklist.CompletionCell`) |

All three must exist in the provider's columns (else it throws). Other provider columns show as ordinary grid columns.

### Layout and behaviour

- Rows are drawn in the order the provider loaded them; `sortChecklistProvider` makes that the rank order.
- The rank column and the grid's record-save column are hidden.
- With editing: a delete button column is pinned right (confirm, then `provider.deleteRecords([id])`); rows drag to reorder (the moved row gets `StackRank.between(previous, next)`); a pinned-bottom row "Add an item..." creates an item when a name is committed: `provider.newRecord({ rawData })`, with a rank after the last row. A new item's `record.isNew()` is `true` until saved.
- Without editing (`modules={[]}`): no reordering, no new-item row, no delete column, and the checks cannot be ticked.

### `sortChecklistProvider(provider, { stackRank })`

Calls `provider.setSorting([{ name: stackRank, sortDirection: 0 }])` and returns the provider. Call it before the provider loads (in `onLoad`). Without it the checklist logs a console warning and items show out of order.

### `IChecklist` (grid module `'checklist'`)

| Member | Notes |
|---|---|
| `getFieldMapping()` | |
| `isItem(record)` | `true` for the provider's own records, `false` for the new-item draft row and for totals rows |
| `isCompleted(record)` | `record.getValue(completed) === '1'` |

Reach it with `useGridModule('checklist')` inside a cell, or `grid.modules.find('checklist')` / `grid.modules.observe('checklist', …)` from `onSetup`.

### Parts

| Part | Notes |
|---|---|
| `Checklist.CompletionCell` | AG Grid cell renderer of the completed column; `components: React.ComponentProps<typeof Checklist.CompletionCell>['components']` |
| `Checklist.NameCell` | Cell renderer of the name column; `components: React.ComponentProps<typeof Checklist.NameCell>['components']` |
| `Checklist.Ui.CompletionCheckbox` | Plain UI: `{ isChecked, label, onToggle, disabled?, components? }` |
| `Checklist.Ui.NameCell` | Plain UI: `{ isCompleted, className?, children?, components? }` |

### Labels (`CHECKLIST_LABELS`)

| Key | Default |
|---|---|
| `checklist.newItemPlaceholder` | `Add an item...` |
| `checklist.markItemFinished` | `Mark as finished` (checkbox name and tooltip) |
| `checklist.deleteItem` | `Delete` |
| `checklist.confirmDialog.deleteItem.text` | `Are you sure you want to delete this item?` |

Override with `<LabelsProvider labels={{ 'checklist.newItemPlaceholder': 'New step...' }}>` around the control; translations ship in `CZECH_LABELS`, `POLISH_LABELS`, `HUNGARIAN_LABELS`, `SWEDISH_LABELS` (see `localization.md`).

## Modules

`Checklist.modules` takes grid modules (see `grid.md`):

| Module | Effect |
|---|---|
| `createEditingModule({ enableAutoSave: true })` | The default: each change saves at once |
| `createEditingModule()` | Changes wait for the grid's save (record-save column / `provider.save`); deletes still go out at once |
| `createAggregationModule()` | Totals for numeric columns (e.g. estimates) |
| `createRowSelectionModule({ mode })` | Row selection |
| none (`[]`) | Read-only |

Leave out sorting, filtering and grouping modules: the list order is the rank. Cell range selection (`createCellRangeSelectionModule`) stops row dragging.

## Extension points

### Slots

Set through the column definitions in `onSetup`; each cell keeps every `IGridCellRendererComponents` slot of the grid too.

`checkbox` of `React.ComponentProps<typeof Checklist.CompletionCell>['components']`, the slots of `Checklist.Ui.CompletionCheckbox`:

| Slot | Render props |
|---|---|
| `onRender` | `IUiCheckboxRenderProps & { title, children }`: `{ className, checked, indeterminate?, disabled?, ariaLabel?, onToggle(), title, children }`. Default: a `<button role="checkbox">` |
| `onRenderCheck` | `{ className, checked, isPopping }`. Default: Fluent `Check`. `className` animates a fresh tick |

`name` of `React.ComponentProps<typeof Checklist.NameCell>['components']`, the slots of `Checklist.Ui.NameCell`:

| Slot | Render props |
|---|---|
| `onRender` | `{ className, isCompleted, children? }`. `className` carries the strike-through |

Defaults: `Checklist.Ui.CompletionCheckbox.Button`, `Checklist.Ui.CompletionCheckbox.Check`, `Checklist.Ui.NameCell.Box`.

### Hooks (from the grid, in `onSetup`)

| Hook point | Signature |
|---|---|
| `grid.columns.hooks.definitions` | `(colDefs: ColDef[]) => void`; find by `colDef.colId === fieldMapping.x` |
| `grid.cells.hooks.commands` | `(result: { commands: IUiCommand[], overflowCommands: IUiCommand[] }, { record, columnName }) => void` |
| `grid.cells.hooks.theme` | `(builder, { record, columnName }) => void`; `builder.tint(hue, 'subtle' \| 'strong' \| 'solid')` |
| `editing.locks.hooks.cell` | `(result: IGridLock, { record, columnName }) => void`; set `result.isLocked = true` |
| `grid.hooks.openRecord` | `(request) => void`; set `request.isHandled = true` to open the item yourself |

### Events (provider)

`provider.addEventListener('onAfterRecordSaved', result => …)` (`{ recordId, success, fields }`), `provider.addEventListener('onAfterRecordsDeleted', results => …)`; each returns its remover.

## Recipes

To save to your API (override the provider; see `data-providers.md`):

```ts
import { MemoryDataProvider } from '@talxis/base-controls/data'
import type { IRecord, IRecordSaveOperationResult } from '@talxis/base-controls/data'

class ItemsProvider extends MemoryDataProvider {
    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        try {
            await (record.isNew() ? api.createItem(record.toRawData()) : api.updateItem(record.toRawData()))
        } catch (error) {
            return { recordId: record.getRecordId(), success: false, fields: [], errors: [{ message: (error as Error).message }] }
        }
        return super.onRecordSave(record)
    }
}
const provider = new ItemsProvider({ dataSource: await api.getItems(), metadata, columns })
```

To make it read-only:

```tsx
<Checklist.Root fieldMapping={FIELD_MAPPING} modules={[]} />
```

To save only on an explicit save:

```tsx
<Checklist.Root fieldMapping={FIELD_MAPPING} modules={[createEditingModule()]} />
```

To let people tick items but not rename, add or delete them (the delete column's id is `'checkListDelete'`; the checklist adds it and the new-item row before your hooks run):

```tsx
import type { IGrid } from '@talxis/base-controls'
import type { IRecord } from '@talxis/base-controls/data'

const onSetup = (grid: IGrid) => {
    grid.modules.observe('editing', editing => editing.locks.hooks.cell.add((result, { columnName }) => {
        if (columnName === FIELD_MAPPING.name) result.isLocked = true
    }))
    grid.columns.hooks.definitions.add(colDefs => {
        const index = colDefs.findIndex(colDef => colDef.colId === 'checkListDelete')
        if (index >= 0) colDefs.splice(index, 1)
    })
    grid.hooks.agGridOptions.add(result => {
        result.options.pinnedBottomRowData = result.options.pinnedBottomRowData?.filter(row => !(row as IRecord).isNew?.())
    })
}
<Checklist.Root fieldMapping={FIELD_MAPPING} onSetup={onSetup} />
```

To replace the check with a star:

```tsx
const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(colDefs => {
        const completed = colDefs.find(colDef => colDef.colId === FIELD_MAPPING.completed)!
        const components: React.ComponentProps<typeof Checklist.CompletionCell>['components'] = {
            checkbox: { onRenderCheck: props => <Icon iconName={props.checked ? 'FavoriteStarFill' : 'FavoriteStar'} className={props.className} /> },
        }
        completed.cellRendererParams = { ...completed.cellRendererParams, components }
    })
}
<Checklist.Root fieldMapping={FIELD_MAPPING} onSetup={onSetup} />
```

To style finished names:

```tsx
const faded = mergeStyles({ opacity: 0.5 })
const components: React.ComponentProps<typeof Checklist.NameCell>['components'] = {
    name: { onRender: props => <Checklist.Ui.NameCell.Box {...props} className={css(props.className, props.isCompleted && faded)} /> },
}
//assign to the name column's cellRendererParams.components as above
```

To add a cell command, a colour and a lock using the checklist module:

```ts
import type { IGrid } from '@talxis/base-controls'
import type { IRecord } from '@talxis/base-controls/data'

const onSetup = (grid: IGrid) => {
    const isDone = (record: IRecord) => !!grid.modules.find('checklist')?.isCompleted(record)
    const cells = grid.cells
    cells.hooks.commands.add((result, { record, columnName }) => {
        if (columnName === 'owner' && grid.modules.find('checklist')?.isItem(record) && !record.getValue('owner')) {
            result.commands.push({ key: 'assign', text: 'Assign to me', iconName: 'AddFriend',
                onExecute: () => grid.fields.get(record, 'owner').setValue('Anna Novak') })
        }
    })
    cells.hooks.theme.add((builder, { record, columnName, value }) => {
        //value is undefined where the cell shows none, as in a grouped column
        if (columnName === 'duedate' && value && !isDone(record) && new Date(value as Date) < new Date()) builder.tint(grid.fluentTheme.palette.red)
    })
    grid.modules.observe('editing', editing => editing.locks.hooks.cell.add((result, { record, columnName }) => {
        if (columnName === 'name' && isDone(record)) result.isLocked = true
    }))
}
```

To open an item in a panel instead of navigating:

```tsx
import type { IGrid } from '@talxis/base-controls'
import type { IRecord } from '@talxis/base-controls/data'

const [opened, setOpened] = React.useState<IRecord>()
const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(colDefs => {
        const name = colDefs.find(colDef => colDef.colId === FIELD_MAPPING.name)!
        name.context = { ...name.context, isPrimary: true }   //draws names as links
    })
    grid.hooks.openRecord.add(request => {
        request.isHandled = true
        setOpened(request.record)
    })
}
//<Panel isOpen={!!opened} onDismiss={() => setOpened(undefined)}>…</Panel>; a Form can edit `opened` (see form.md)
```

To log saves and deletes:

```ts
React.useEffect(() => {
    const removers = [
        provider.addEventListener('onAfterRecordSaved', result => console.log('saved', result.recordId, result.fields)),
        provider.addEventListener('onAfterRecordsDeleted', results => console.log('deleted', results.length)),
    ]
    return () => removers.forEach(remove => remove())
}, [])
```

To show totals of an estimate column:

```tsx
<Checklist.Root fieldMapping={FIELD_MAPPING} modules={[createEditingModule({ enableAutoSave: true }), createAggregationModule()]} />
```

## Pitfalls

- **Items out of order / console warning**: wrap the provider in `sortChecklistProvider(provider, FIELD_MAPPING)` inside `onLoad`, before it loads.
- **Throws on mount**: every column in `fieldMapping` must be in the provider's columns.
- **Changes lost on remount**: create the provider (or its data) outside the component; `onLoad` runs on every mount.
- **`fieldMapping` / `modules` changes ignored**: both are read once at mount.
- **Nothing editable, no add row**: `modules={[]}` or a module list without `createEditingModule` makes it read-only.
- **Completion compares with `'1'`**: `isCompleted` reads `getValue(completed) === '1'` (a TwoOptions field reads back as `'1'`/`'0'`). Use a `TwoOptions` column; compare yourself through `grid.modules.find('checklist')?.isCompleted(record)`.
- **Ranks**: use `StackRank.between(prev, next)` for new ranks; equal or empty ranks give an unstable order.
- **Drag does nothing**: sorting by another column, cell range selection or a read-only list stop reordering.
- **Deletes are immediate** even with a non-auto-save editing module.
- **Cell commands**: push `IUiCommand` (`{ key, text, iconName, onExecute }`) to `result.commands`, not Fluent menu items.
