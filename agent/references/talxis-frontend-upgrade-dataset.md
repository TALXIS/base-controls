# Upgrade lists, grids, checklists and maps from 1.x

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers what became of `DatasetControl`, `Grid`, cell renderers, `Ribbon`, `CheckList`, `Map` and the dataset adapters of `@talxis/base-controls` 1.x.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

Read this when 1.x code renders one of these controls. Packages, imports and changed record values come first, in `talxis-frontend-upgrade.md`. For the settings and scripts of the ready-made Grid and VirtualDataset, with nothing to compile, read `talxis-frontend-upgrade-packaged-pcf.md` instead.

## A list with a grid

Flags become parts and modules: a part shows because you render it, a feature works because you add its module.

```tsx 1.x
const dataset = new Dataset(new MemoryDataProvider({ dataSource: ORDERS, metadata: METADATA }))
dataset.setColumns(COLUMNS)

<DatasetControl
    context={context}
    parameters={{
        Grid: dataset, Height: { raw: '480px' }, EnableEditing: { raw: true }, EnablePagination: { raw: true }, EnableQuickFind: { raw: true },
    }}
    onGetControlComponent={props => <Grid {...props} />} />
```

```tsx
import ReactDOM from 'react-dom'
import { App, createEditingModule, createFilteringModule, createRowSelectionModule, createSortingModule, DatasetControl, Grid } from '@talxis/frontend'
import { DataTypes, type IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const ORDERS = [
    { orderid: 'o1', customer: 'Contoso', amount: 4200, due: '2026-04-10' },
    { orderid: 'o2', customer: 'Fabrikam', amount: 1850, due: '2026-04-17' },
]
const COLUMNS: IColumn[] = [
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: 2 } },
]

const loadOrders = async () => ({
    provider: new MemoryDataProvider({
        dataSource: ORDERS, columns: COLUMNS, pageSize: 25,
        metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'customer', LogicalName: 'order' },
    }),
})

//the first three are what a 1.x grid did without being asked
const gridModules = [createRowSelectionModule({ mode: 'multiple' }), createSortingModule(), createFilteringModule(), createEditingModule()]

const Orders = () => <DatasetControl.Root onLoad={loadOrders} height='480px' stateKey='orders'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide modules={gridModules} stateKey='grid' />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start><DatasetControl.PageSizeSwitcher /></DatasetControl.Footer.Start>
        <DatasetControl.Footer.End><DatasetControl.Pagination /></DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>

ReactDOM.render(<App><Orders /></App>, document.getElementById('root'))
```

- Create the provider inside `onLoad`. It runs at mount, on a view switch and on a reload, and the control destroys the provider after itself. To keep one you made outside, set `destroyProviderOnUnmount={false}`.
- The `Dataset` wrapper goes. Sorting, filtering and columns are set on the provider or in its options.
- `onGetDatasetControlInstance` and the `DatasetControl` class of `dist/utils/dataset-control` are gone: `DatasetControl.Root` builds the runtime. Take it in `onSetup={control => …}`, or below the root with `useDatasetControl()`. `getDataset()` is `control.provider`, `requestRemount()` is `control.reload()`, and what `setInterceptor('onInitialize', …)` did goes into `onLoad`.

| 1.x parameter (default when left out) | 2.x |
|---|---|
| `Height`, `DestroyDatasetOnUnmount` (on) | `height`, `destroyProviderOnUnmount` of `DatasetControl.Root` |
| `EnableQuickFind` (on), `EnableCommandBar` (on), `EnablePagination` (on), `EnableEditColumns` (off) | Render `DatasetControl.QuickFind`, `.Ribbon`, `.Pagination`, `.EditColumns` |
| `EnablePageSizeSwitcher` (on), `EnableRecordCount` (on) | `DatasetControl.PageSizeSwitcher`, with `enablePageSizeChange={false}` or `enableRecordCount={false}` to leave one out |
| `SelectableRows` (`multiple`) | `createRowSelectionModule({ mode: 'single' \| 'multiple' })`; leave it out for `none` |
| `EnableSorting` (on), `EnableFiltering` (on) | `createSortingModule()`, `createFilteringModule()` |
| `EnableEditing` (off), `EnableAutoSave` (off) | `createEditingModule({ enableAutoSave })` |
| `EnableGrouping` (off), `EnableGroupedColumnsPinning` (on), `DefaultExpandedGroupLevel` | `createGroupingModule({ pinGroupedColumns, defaultExpandedLevel })`, needs a licence |
| `GroupingType` | `grouping: { type: 'nested' \| 'flat' }` of the view that `getView` returns |
| `EnableAggregation` (off) | `createAggregationModule()` |
| `EnableNavigation` (on), `EnableZebra` (on), `EnableOptionSetColors` (off), `RowHeight` (42), `MaxVisibleRows` (15) | Props of the grid in camelCase, same defaults |
| `LicenseKey` | `createLicenseModule({ key })`. `Grid.ClientSide` without grouping needs none |
| `InlineRibbonButtonIds` | The host's commands: `createInlineRibbonModule({ commandButtonIds, getRecordCommands })`. Your own: `grid.cells.hooks.commands` |
| `EnableChangeEditor`, `EnableMultiEdit` | Nothing; they had no effect |

## Columns

`IColumn` keeps `name`, `displayName`, `dataType`, `visualSizeFactor`, `order`, `isHidden`, `isPrimary`, `isVirtual`, `disableSorting`, `grouping`, `aggregation`, `metadata`. How the grid draws a column is set in the grid, in `onSetup`:

| 1.x, on the column | 2.x, on the column definition |
|---|---|
| `alignment: 'center'` | `context.alignment` |
| `oneClickEdit: true` | `context.oneClickEdit` |
| `autoHeight: true` | `autoHeight` |
| `isDraggable: false` | `suppressMovable: true` |
| `controls: [{ appliesTo, name, bindings }]` | `context.control`: `renderer` and `editor`, each `{ name?, parameters: { X: { raw } } }` |
| `type: 'action'`, a column for buttons | `grid.columns.createUnboundColDef({ colId })` |

```tsx
const setUpGrid = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        const done = columnDefs.find(columnDef => columnDef.colId === 'done')
        if (done) {
            done.context = { ...done.context, oneClickEdit: true, alignment: 'center' }
            done.suppressMovable = true
        }
    })
}

const Tasks = () => <Grid.ClientSide onSetup={setUpGrid} />
```

The hook changes the array in place and runs on every load.

The provider's interceptors `onOpenDatasetItem` and `onRecordSave` still work. The events `onDatasetItemOpened` and `onDatasetDestroyed` of versions before 1.2602 are gone: use `grid.hooks.openRecord` and `onDestroyed`.

## Record expressions

`record.expressions.setValueExpression`, `setFormattedValueExpression`, `setDisabledExpression`, `setRequiredLevelExpression`, `setValidationExpression` and `setCurrencySymbolExpression` still work, in a provider's `onRecordLoaded`. **Everything under `record.expressions.ui` still compiles and does nothing.** Each becomes one hook, added once for the grid:

| 1.x `record.expressions.ui` | 2.x |
|---|---|
| `setCustomFormattingExpression` | `grid.cells.hooks.theme` |
| `setLoadingExpression` | `grid.cells.hooks.loading` |
| `setControlParametersExpression` | `grid.cells.hooks.control`: change `result.control.parameters` |
| `setCustomControlsExpression` | `grid.cells.hooks.control`: set `result.control.name`; `appliesTo: 'editor'` is `cell.takesInput` |
| `setCustomControlComponentExpression` | The `columnControl` slot ("Cell renderers of your own") |
| `setNotificationsExpression` | `grid.cells.hooks.commands` |
| `setHeightExpression` (before 1.2602) | `grid.rows.hooks.height`, for the row |

```tsx 1.x
provider.addEventListener('onRecordLoaded', record => {
    record.expressions.ui.setLoadingExpression('progress', () => savingIds.has(record.getRecordId()))
    record.expressions.ui.setCustomFormattingExpression('due', theme => isLate(record) ? { backgroundColor: theme.semanticColors.errorBackground } : undefined)
    record.expressions.ui.setNotificationsExpression('customer', () => [{ uniqueId: 'call', iconName: 'Phone', text: 'Call', actions: [{ actions: [() => call(record)] }] }])
})
```

```tsx
const setUpCells = (grid: IGrid) => {
    grid.cells.hooks.loading.add((result, { record, columnName }) => {
        result.isLoading ||= columnName === 'progress' && savingIds.has(record.getRecordId())
    })
    grid.cells.hooks.theme.add((builder, { record, columnName, row }) => {
        if (row === 'record' && columnName === 'due' && isLate(record)) {
            builder.tint(grid.fluentTheme.palette.red, 'subtle')
        }
    })
    grid.cells.hooks.commands.add((result, { record, columnName, row }) => {
        if (row === 'record' && columnName === 'customer') {
            result.commands.push({ key: 'call', text: 'Call', iconName: 'Phone', onExecute: () => call(record) })
        }
    })
}
```

A hook also runs for group and total rows: `row` says which. When something outside the record changes the answer, such as `savingIds`, call `grid.cells.render()`. Buttons show on the row that is hovered, focused or selected; in 1.x they showed on every row.

## The header and its buttons

The chain of `onRenderHeader`, `onRenderRibbonQuickFindWrapper`, `onRenderRibbon` and `onRenderCommandBar` goes: compose the header yourself, and give the ribbon its commands.

```tsx 1.x
onOverrideComponentProps={() => ({ onRender: (props, render) => render({ ...props, onRenderHeader: (header, renderHeader) => renderHeader({ ...header,
    onRenderRibbonQuickFindWrapper: (wrapper, renderWrapper) => renderWrapper({ ...wrapper, onRenderRibbon: (ribbon, renderRibbon) => renderRibbon({ ...ribbon,
        onRenderCommandBar: (bar, renderBar) => renderBar({ ...bar, items: [...bar.items, { key: 'add', text: 'Add', onClick: addField }] }) }) }) }) }) })}
```

```tsx
const FieldsHeader = () => {
    const provider = useDataProvider()

    const loadCommands = (): IRibbonCommand[] => {
        const ids = provider.getSelectedRecordIds()
        const commands: IRibbonCommand[] = [{ id: 'add', label: 'Add field', icon: { name: 'Add' }, onExecute: () => addField() }]
        if (ids.length > 0) {
            commands.push({ id: 'delete', label: 'Delete', icon: { name: 'Delete' }, onExecute: () => deleteFields(ids) })
        }
        return commands
    }

    return <DatasetControl.Header>
        <DatasetControl.Header.Start><FieldFilters /></DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon onLoad={loadCommands} enableRefresh={false} />
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
}
```

The ribbon calls `onLoad` again when the selection changes. 1.x also asked the provider for the host's commands (`onRetrieveRecordCommand`); 2.x shows only yours and the built-in *Save*, *Discard changes* and *Refresh*. To change them from outside: `control.ribbon.hooks.commands.add(commands => …)` in `onSetup`.

## AG Grid's own props

```tsx 1.x
<Grid {...props} onOverrideComponentProps={agProps => ({
    ...agProps, suppressRowHoverHighlight: true, rowClassRules: { closed: params => isClosed(params.data) },
    onGridReady: event => { event.api.ensureIndexVisible(0); agProps.onGridReady?.(event) },
})} />
```

```tsx
const setUpGrid = (grid: IGrid) => {
    grid.hooks.agGridOptions.add(result => { result.options.suppressRowHoverHighlight = true })
    grid.rows.addRowClass('closed', ({ record }) => isClosed(record))
}
const showFirstRow = (grid: IGrid) => grid.services.get('gridApi').ensureIndexVisible(0)

const Orders = () => <Grid.ClientSide onSetup={setUpGrid} onReady={showFirstRow} />
```

Options that AG Grid reads only when it is created go into `grid.hooks.agGridInitialOptions`. Never set `columnDefs` through `gridApi`; the next load overwrites them.

## Cell renderers of your own

1.x replaced `colDef.cellRenderer` and wrapped `Cell` with `ICellProps`. In 2.x the cell stays the grid's, with its lock, buttons and editor, and you draw the value in a slot:

```tsx 1.x
const Progress = (props: ICellProps) => props.value.loading ? <Cell {...props} /> : <ProgressIndicator percentComplete={props.value.value / 100} />
colDef.cellRenderer = Progress
```

```tsx
const progressCell: IGridCellRendererComponents = {
    columnControl: {
        onRender: (props, defaultRender) => {
            if (props.parameters.CellType.raw === 'editor') {
                return defaultRender(props)
            }
            const record = props.parameters.Record.raw
            return <ProgressIndicator percentComplete={Number(record.getValue('progress') ?? 0) / 100} />
        },
    },
}

const setUpProgress = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        const progress = columnDefs.find(columnDef => columnDef.colId === 'progress')
        if (progress) {
            progress.cellRendererParams = { ...progress.cellRendererParams, components: progressCell }
        }
    })
}
```

Your components inside a cell read it with `useGridCell()` (`getRecord()`, `getColumnName()`, `isLoading()`) instead of `props.record`, `props.baseColumn`, `props.value`. A cell from scratch is `<Grid.Cell.Root {...props}><Grid.Cell.Control>…</Grid.Cell.Control></Grid.Cell.Root>` as a `cellRenderer`. More: `talxis-frontend-grid-customize.md`.

## A PCF with `DatasetAdapter` or `VirtualDatasetAdapter`

```tsx 1.x
private _adapter = new DatasetAdapter()
init(context, notifyOutputChanged, state, container) { this._adapter.init(context, container, state) }
updateView(context) {
    this._adapter.updateView(context, props => ReactDOM.render(<DatasetControl {...props} onGetControlComponent={p => <Grid {...p} />} />, this._container))
}
```

```tsx
import {
    createPcfBoundDatasetFrame, getPcfBoundDatasetGridParameters, type IPcfBoundDatasetEntryInputs, type IPcfBoundDatasetGridInputs, type IPcfVirtualDatasetEntryInputs,
    PcfBoundDatasetEntry, PcfBoundDatasetGrid, PcfBoundDatasetLayout, PcfDatasetGrid, PcfVirtualDatasetEntry, PcfVirtualDatasetLayout,
} from '@talxis/frontend'

const GridFrame = createPcfBoundDatasetFrame('grid', props => <PcfBoundDatasetLayout {...props}><PcfBoundDatasetGrid {...props} /></PcfBoundDatasetLayout>)

/** Was a DatasetAdapter: the records of the host's view. */
export class HostGrid extends PcfBoundDatasetEntry<IPcfBoundDatasetEntryInputs & IPcfBoundDatasetGridInputs> {
    constructor() {
        super({
            frame: { component: GridFrame },
            onConfigureControl: context => ({ parameters: { ...getPcfBoundDatasetGridParameters(context.parameters) } }),
        })
    }
}

/** Was a VirtualDatasetAdapter: views from a JSON property. */
export class ViewsGrid extends PcfVirtualDatasetEntry<IPcfVirtualDatasetEntryInputs> {
    constructor() {
        super({ onRender: props => <PcfVirtualDatasetLayout {...props}><PcfDatasetGrid /></PcfVirtualDatasetLayout> })
    }
}
```

The manifest changes with it: the data-set `Grid` is `Dataset`, `RibbonGroupingDataset` is `CommandRecords`; of a virtual PCF, `Data` and `Columns` become one JSON property `Views`. All properties: `talxis-frontend-pcf-dataset.md`. The forms, views and scripts that use the PCF change too, exactly as for the ready-made ones: `talxis-frontend-upgrade-packaged-pcf.md`. `onInitialize` of an adapter becomes `onConfigureControl`, `onConfigureViews`, or `onSetup`.

## `CheckList`

```tsx 1.x
<CheckList
    onInitialize={() => ({ data: checks, columns: CHECK_COLUMNS, fieldMapping: { id: 'checkid', name: 'name', stackRank: 'rank', completed: 'done' } })}
    labels={{ newItemPlaceholder: 'New check…' }} height='400px' onDataChanged={saveChecks} />
```

```tsx
import { Checklist, DatasetControl, type IChecklistFieldMapping, LabelsProvider, sortChecklistProvider } from '@talxis/frontend'
import { DataTypes, type IColumn, type IRawRecord, MemoryDataProvider } from '@talxis/frontend/data'

const CHECK_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Check', dataType: DataTypes.SingleLineText },
    { name: 'done', displayName: 'Done', dataType: DataTypes.TwoOptions },
    { name: 'rank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
]
const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'rank', completed: 'done' }

interface IChecksProps {
    checks: IRawRecord[]
    onDataChanged: (checks: IRawRecord[]) => void
}

export const Checks = (props: IChecksProps) => {
    const loadChecks = () => {
        const provider = new MemoryDataProvider({
            dataSource: props.checks, columns: CHECK_COLUMNS,
            metadata: { PrimaryIdAttribute: 'checkid', PrimaryNameAttribute: 'name', LogicalName: 'check' },
        })
        const report = () => props.onDataChanged(provider.getDataSource() as IRawRecord[])
        provider.addEventListener('onAfterRecordSaved', report)
        provider.addEventListener('onAfterRecordsDeleted', report)
        return { provider: sortChecklistProvider(provider, FIELD_MAPPING) }
    }

    return <LabelsProvider labels={{ 'checklist.newItemPlaceholder': 'New check…' }}>
        <DatasetControl.Root onLoad={loadChecks} height='400px'>
            <DatasetControl.Body><Checklist.Root fieldMapping={FIELD_MAPPING} /></DatasetControl.Body>
        </DatasetControl.Root>
    </LabelsProvider>
}
```

- `sortChecklistProvider` is a must: 1.x sorted by the rank itself.
- `fieldMapping.id` is the provider's `PrimaryIdAttribute`. The `completed` column must be `TwoOptions`.
- Items save as they change, as before. `enableEditing={false}` becomes `modules={[]}`.
- `onItemCreated`, `onItemMoved`, `onItemCompletionChanged`, `onItemSaved` are all saves: `onAfterRecordSaved`. `onItemDeleted` is `onAfterRecordsDeleted`. `onReady(api)` with `api.getData()` is `provider.getDataSource()`.

More: `talxis-frontend-checklist.md`.

## `Map`

```tsx 1.x
<Map context={context} parameters={{ Dataset: dataset, MapProvider: createGoogleMapsProvider({ apiKey }),
    PinMetadata: { LatitudeAttributeName: 'lat', LongitudeAttributeName: 'lng' } }} />
```

```tsx
import { DatasetControl, type IDatasetControlStore, Map } from '@talxis/frontend'

const Sites = (props: { apiKey: string; onLoad: () => Promise<IDatasetControlStore> }) => <DatasetControl.Root onLoad={props.onLoad} height='480px'>
    <DatasetControl.Body>
        <Map.GoogleMaps.Root apiKey={props.apiKey} fieldMapping={{ latitude: 'lat', longitude: 'lng' }} />
    </DatasetControl.Body>
</DatasetControl.Root>
```

A provider of your own for Leaflet becomes `<Map.Leaflet.Root fieldMapping>`, which needs `import 'leaflet/dist/leaflet.css'`. Any other map library is a `library` module of `Map.Root` (`talxis-frontend-map.md`). Importing `Map` hides JavaScript's `Map` in that file.

## Edit columns

`<EditColumns>` with `components` that added buttons becomes `<DatasetControl.EditColumns />` in the header and two hooks:

```tsx
const setUpEditColumns = (control: IDatasetControl) => {
    control.editColumns.hooks.commands.add((commands, session) => {
        commands.push({ key: 'create', text: 'New column', iconName: 'Add', onExecute: async () => {
            const column = await createColumn()
            if (column) {
                session.addColumn(column)
            }
        } })
    })
    control.editColumns.hooks.columnCommands.add((commands, column) => {
        commands.push({ key: 'edit', text: 'Edit', iconName: 'Edit', iconOnly: true, onExecute: () => editColumn(column.name) })
    })
}
```

`IEditColumnsRef` is `control.editColumns`: `open()`, `close()`, `save()`, `getSession()`.

## Names

`DatasetControl`, `Grid`, `Map` and `IDatasetControlProps` keep their names with a new shape. `IGrid` and `IMap` are now the runtimes; their props are `IGridProps` and `IMapProps`.

| 1.x | 2.x | Do |
|---|---|---|
| `IDatasetControlParameters`, `IGridParameters`, `IMapParameters` | `IDatasetControlProps`, `IGridProps`, `IMapProps` | The parameter table above |
| `IHeaderProps`, `IFooterProps`, `IRibbonQuickFindWrapperProps`, `IGridOutputs`, `IMapOutputs` | none | Compose the parts |
| `IDatasetControlComponentProps`, `IComponentProps` | `IDatasetControlComponents` | Slots of `DatasetControl.Root`: `container`, `skeleton`, `mountError`, `loadingOverlay`, `executeError` |
| `DatasetControlSkeleton` | `DatasetControl.Ui.Skeleton` | |
| `IPaginationProps`, `IQuickFindProps` | `React.ComponentProps<typeof DatasetControl.Pagination>`, `React.ComponentProps<typeof DatasetControl.QuickFind>` | Restyle with their `components` |
| `Notifications`, `INotificationsProps`, `NOTIFICATIONS_LABELS` | `NotificationMessageBar`, `INotificationMessageBarProps`, `NOTIFICATION_MESSAGE_BAR_LABELS` | `<NotificationMessageBar.Root messages>`. In a list: `<DatasetControl.Notifications />` and `control.notifications.add(…)` |
| `GridCellRenderer`, `IGridCellRenderer`, `IGridCellRendererParameters` | `Grid.ValueRenderer`, `IGridValueRenderer`, `IGridValueRendererParameters` | `Dataset` is `Provider`; icons are `{ raw: IIconProps }`, not JSON |
| `IGridCellRendererComponentProps` | `IGridCellRendererComponents` | Slots of the cell. Of the value: `React.ComponentProps<typeof Grid.ValueRenderer>` |
| `Cell`, `ICellProps` | `Grid.Cell`, `IGridCellParams` | "Cell renderers of your own" |
| `GridInlineRibbon`, `IGridInlineRibbon`, `IRibbonParameters` | `createInlineRibbonModule`, `IInlineRibbonParameters` | |
| `CheckList`, `ICheckListProps`, `ICheckListFieldMapping`, `CHECK_LIST_LABELS` | `Checklist`, `IChecklistProps`, `IChecklistFieldMapping`, `CHECKLIST_LABELS` | Keys gain `checklist.` in front |
| `ICheckListApi`, `ICheckListEvents`, `ICheckListInitializeResult` | none | The provider and its events |
| `createGoogleMapsProvider`, `IMapProvider`, `IMapProviderProps`, `IGoogleMapsConfig` | `Map.GoogleMaps`, `IMapLibrary`, `IGoogleMapsProps` | |
| `IMapLocation` | `IMapPoint` | `map.getPoint(record)` |

## What changes without a type error

| Change | Do |
|---|---|
| A grid without modules only shows records | Add selection, sorting and filtering, as in the first example |
| `record.expressions.ui.…` does nothing | "Record expressions" |
| The host's ribbon commands are not loaded | Give the ribbon your own, or use `PcfBoundDatasetEntry` |
| Date values are `Date`, date-only columns need `Behavior: 2` | `talxis-frontend-upgrade.md`, "What the typecheck does not see" |
| Columns, sorting and page kept by 1.x (`state.DatasetControlState`) are not read. Without a `stateKey` nothing is kept | Set `stateKey` |
| A grid with a validation hook (`grid.validation.hooks.result`) replaces every `setValidationExpression` of its records | Move them all into the hook, or keep them all |
