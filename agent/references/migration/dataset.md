# Dataset controls

- `<DatasetControl parameters={{ Grid: dataset, Enable…: { raw } }}>` (or `onGetDatasetControlInstance` + `onGetControlComponent`) → `<DatasetControl.Root onLoad={() => ({ provider })}>` composed of parts (`Header`, `ViewSwitcher`, `Ribbon`, `QuickFind`, `EditColumns`, `Notifications`, `Body`, `EmptyState`, `Footer`, `Pagination`, `PageSizeSwitcher`). A part shows because you render it; every `Enable…` visibility flag is gone. `onLoad` gets an `IDataProvider`, not an `IDataset`, and runs on every load (mount, view switch, reload).
- `<Grid parameters={{ EnableEditing, EnableSorting, SelectableRows, LicenseKey, … }}>` → `<Grid.ClientSide modules={[…]}>` (or `Grid.ServerSide`) inside `DatasetControl.Body`. Every feature is a module (`createEditingModule`, `createSortingModule`, `createLicenseModule`…); a grid without the module has no sorting, filtering, selection or editing. AG Grid props from `onOverrideComponentProps` → hooks on the grid runtime (`grid.hooks.agGridOptions`, `grid.columns.hooks.definitions`, `grid.cells.hooks.*`). The grid no longer reads `record.expressions.ui.*` (formatting, loading, control parameters, custom control): use cell hooks.
- `onOverrideComponentProps` render-prop chains (`onRender` → `onRenderHeader` → `onRenderRibbonQuickFindWrapper` → `onRenderRibbon` → `onRenderCommandBar`) → compose the parts yourself, change commands with `DatasetControl.Ribbon onLoad` / `control.ribbon.hooks.commands`, restyle with each part's `components` slots.
- A PCF over the host's view or JSON views no longer wires `DatasetAdapter`/`VirtualDatasetAdapter` + `DatasetControl` + `Grid`: extend `PcfBoundDatasetEntry` / `PcfVirtualDatasetEntry` (`pcf.md`). `CheckList` and `Map` are now bodies inside a `DatasetControl` that read its provider. `IGrid` and `IMap` now name the runtimes; their props are `IGridProps` / `IMapProps`.

| 1.x | 2.x | Do |
|---|---|---|
| `DatasetControl` | `DatasetControl` (`@talxis/base-controls`) | Namespace: render `DatasetControl.Root` with parts; see Recipes 1–2 |
| `CheckList` | `Checklist` | `<Checklist.Root fieldMapping>` inside `DatasetControl.Body`; see Recipe 6 |
| `ICheckListFieldMapping` | `IChecklistFieldMapping` | Rename; drop `id` (the provider's `metadata.PrimaryIdAttribute`) |
| `Grid` | `Grid` | Namespace: `Grid.ClientSide` / `Grid.ServerSide` in `DatasetControl.Body`; flags become modules; see Recipe 2 |
| `IHeaderProps` | — | Removed: compose `DatasetControl.Header` (`.Start`, `.End`) with parts and your own children; see Recipe 3 |
| `ICheckListApi` | — | Removed: `getData()` → `provider.getRecords().map(r => r.toRawData())`; events → provider events; see Recipe 6 |
| `ICheckListInitializeResult` | `IDatasetControlStore` | Removed: build a `MemoryDataProvider({ dataSource, metadata, columns })` and return `{ provider }` from `onLoad` |
| `IComponentProps` | `IDatasetControlComponents` | Slots on `DatasetControl.Root components` (`container`, `skeleton`, `mountError`, `loadingOverlay`, `executeError`); header/footer are parts you render |
| `IMapProvider` | `IMapModule` + `IMapLibrary` | Removed: `Map.Leaflet.Root` / `Map.GoogleMaps.Root` built in; your own library is a `library` module under `Map.Root` (`map.md`) |
| `IMapProviderProps` | — | Removed: `locations` → `useMapRecords()` + `map.getPoint(record)`; draw pins with `<Map.Markers>` |
| `IRibbonQuickFindWrapperProps` | — | Removed: put `DatasetControl.Ribbon` / `.QuickFind` / `.EditColumns` in `DatasetControl.Header.End` |
| `Map` | `Map` | `<Map.GoogleMaps.Root apiKey fieldMapping>` / `<Map.Leaflet.Root fieldMapping>` inside a `DatasetControl`; see Recipe 7 |
| `createGoogleMapsProvider` | — | Removed: `<Map.GoogleMaps.Root apiKey={key} fieldMapping={…} />` |
| `IGrid` | `IGridProps` | Rename the props type; 2.x `IGrid` is the grid runtime (`onSetup(grid)`) |
| `CHECK_LIST_LABELS` | `CHECKLIST_LABELS` | Keys gain a prefix (`newItemPlaceholder` → `checklist.newItemPlaceholder`); override with `LabelsProvider` or PCF resx, not a `labels` prop |
| `GridCellRenderer` | `Grid.ValueRenderer` | Rarely rendered yourself now: change a cell with `cells.hooks.control` / the `columnControl` slot (Recipe 5); a custom link click → `grid.hooks.openRecord` |
| `GridInlineRibbon` | `createInlineRibbonModule` | Grid module drawing host commands as row commands; `PcfBoundDatasetEntry` adds it from `InlineRibbonButtonIds`. Restyle via the cell's `commands.onRenderCommandBar` slot |
| `IDatasetControlProps` | `IDatasetControlProps` | Same name, new shape: `onLoad`, `children`, `modules`, `height`, `className`, `stateKey`, `components`, `onSetup`, `onReady`, `destroyProviderOnUnmount` |
| `IGridInlineRibbon` | `IInlineRibbonParameters` | `{ commandButtonIds: string[], columnName?, getRecordCommands }` |
| `CheckListDatasetControl` | — | Removed (internal) |
| `CheckListDatasetControlFactory` | — | Removed (internal) |
| `DatasetControlSkeleton` | `DatasetControl.Ui.Skeleton` | Slot `components.skeleton.onRender` on `DatasetControl.Root` |
| `ICheckListDatasetControl` | `IChecklist` | The grid module `'checklist'`: `grid.modules.find('checklist')`, `useGridModule('checklist')` |
| `ICheckListDatasetControlEvents` | — | Removed: provider events `onAfterRecordSaved`, `onAfterRecordsDeleted` |
| `ICheckListDatasetControlParameters` | — | Removed |
| `ICheckListEvents` | — | Removed: provider events (moves and ticks are saves) |
| `ICheckListLabels` | `CHECKLIST_LABELS` | Removed type; label keys `checklist.*` |
| `ICheckListProps` | `IChecklistProps` | Grid props + `fieldMapping`, `modules`; see Recipe 6 |
| `IColorfulOptionSetValueRendererProps` | `React.ComponentProps<typeof Grid.Ui.ValueRenderer.OptionSet>` | Plain UI `{ options, alignment?, components? }` |
| `IColorfulOptionValueRendererProps` | `React.ComponentProps<typeof Grid.Ui.ValueRenderer.OptionSet>['components']` | Slot `onRenderOption` |
| `IDatasetControlComponentProps` | `IDatasetControlComponents` | Rename; slots, not `onRender` chains |
| `IDatasetControlParameters` | `IDatasetControlProps` + parts | `Height` → `height`; `DestroyDatasetOnUnmount` → `destroyProviderOnUnmount`; `EnableEditColumns` → render `DatasetControl.EditColumns`; `ClientApi…` → dataset entries only (Recipe 1) |
| `IDatasetControlSkeletonProps` | `React.ComponentProps<typeof DatasetControl.Ui.Skeleton>` | `{ height?, columns?, rowCount?, showHeader?, showFooter? }` |
| `IFileRendererProps` | `React.ComponentProps<typeof Grid.Ui.ValueRenderer.File>` | Slot `onRenderFile` of `Grid.ValueRenderer` |
| `IFooterProps` | — | Removed: compose `DatasetControl.Footer` (`.Start`, `.End`) |
| `IGoogleMapsConfig` | `IGoogleMapsProps` | `apiKey` (+ `mapId`) are props of `Map.GoogleMaps.Root` |
| `IGridCellRenderer` | `IGridValueRenderer` | Rename |
| `IGridCellRendererComponentProps` | `IGridCellRendererComponents` | Cell slots (`columnControl`, `container`, `loading`, `commands`, `fieldError`, `lockIcon`); value slots: `React.ComponentProps<typeof Grid.ValueRenderer>['components']` |
| `IGridCellRendererParameters` | `IGridValueRendererParameters` | `Dataset` → `Provider`; adds `Cell`, `Runtime`, `IsPrimaryColumn`; icons are `{ raw: IIconProps \| null }` |
| `IGridOutputs` | — | Removed |
| `IGridParameters` | `IGridProps` + modules | See the flag table under Recipe 2 |
| `IMap` | `IMapProps` | Rename the props type; 2.x `IMap` is the map runtime |
| `IMapLocation` | `IMapPoint` | `{ latitude, longitude }` from `map.getPoint(record)`; the id is the record's |
| `IMapOutputs` | — | Removed |
| `IMapParameters` | `IMapProps` | `Dataset` → the surrounding `DatasetControl`; `PinMetadata.{Latitude,Longitude}AttributeName` → `fieldMapping: { latitude, longitude }`; `MapProvider` → `Map.GoogleMaps`/`Map.Leaflet` |
| `INotificationsLabels` | `NOTIFICATION_MESSAGE_BAR_LABELS` | Key `notificationMessageBar.groupedNotificationsSummary` |
| `INotificationsProps` | `INotificationMessageBarProps` | `messages` (now also `SUCCESS`, `id`, `onDismiss`), `components`; no `labels` prop |
| `IPaginationProps` | `React.ComponentProps<typeof DatasetControl.Pagination>['components']` | Slots `onRenderButton`, `pageNumberField`…; page size is its own part `DatasetControl.PageSizeSwitcher` |
| `IQuickFindProps` | `React.ComponentProps<typeof DatasetControl.QuickFind>['components']` | Slots `onRender`, `onRenderTextField`, `compact`, `callout` |
| `IRibbonParameters` | `IInlineRibbonParameters` | The inline ribbon's parameters; see `IGridInlineRibbon` |
| `IValueRendererProps` | `React.ComponentProps<typeof Grid.ValueRenderer>['components']` | `onRenderText`, `onRenderLink`, `onRenderLookup`, `onRenderFile`, `options`, `affixIcon` |
| `NOTIFICATIONS_LABELS` | `NOTIFICATION_MESSAGE_BAR_LABELS` | Rename |
| `Notifications` | `NotificationMessageBar` | `<NotificationMessageBar.Root messages={…} />`; inside a DatasetControl render `<DatasetControl.Notifications />` and add with `control.notifications.add(…)` |

## Recipe 1: a PCF over the host's view (subgrid / home page)

```tsx
// 1.x
private _adapter = new DatasetAdapter()
init(context, notify, state, container) { this._adapter.init(context, container, state) }
updateView(context) {
    this._adapter.updateView(context, props => ReactDOM.render(<DatasetControl {...props}
        onGetControlComponent={p => <Grid {...p} parameters={{ ...p.parameters, LicenseKey: { raw: KEY } }} />} />, this._container))
}
// 2.x
import { createPcfBoundDatasetFrame, IPcfBoundDatasetEntryInputs, IPcfBoundDatasetGridInputs, PcfBoundDatasetEntry, PcfBoundDatasetGrid, PcfBoundDatasetLayout, getPcfBoundDatasetGridParameters } from '@talxis/base-controls'
const GridFrame = createPcfBoundDatasetFrame('grid', props => <PcfBoundDatasetLayout {...props}><PcfBoundDatasetGrid {...props} /></PcfBoundDatasetLayout>)
export class Grid extends PcfBoundDatasetEntry<IPcfBoundDatasetEntryInputs & IPcfBoundDatasetGridInputs> {
    //licence key: add `licenseKey: KEY` before the grid's parameters
    constructor() { super({ frame: { component: GridFrame }, onConfigureControl: context => ({ parameters: { ...getPcfBoundDatasetGridParameters(context.parameters) } }) }) }
}
```
Watch: rename manifest properties: the data-set is `Dataset` (1.x `Grid`), AG Grid column JSON is `GridColumns`, `Columns` stays the `IColumn` overlay. `EnableQuickFind`, `EnableCommandBar`, `HomePageGridClientApiRibbonButtonId`, `RibbonGroupingDataset` are not read (the host draws its own header). `EnableEditColumns` shows Edit columns above the grid, for subgrids; off when unset. The footer follows the `Enum`s `EnablePagination` (moving between pages), `EnablePageSizeSwitcher` (changing the page size) and `EnableRecordCount` (the total), each on when unbound; with all three off there is no footer. With `Height` empty the control fills a home page. A `ClientApiFunctionName` script now receives `{ datasetControl, controlId, config, setConfig }` (not `{ dataset }`) and must call `setConfig`, or the control stays loading; the forms, views and scripts already set up for the PCF move by [`dataset-pcf.md`](dataset-pcf.md). For JSON/memory data (`VirtualDatasetAdapter`, `Data` + `EntityMetadata`) extend `PcfVirtualDatasetEntry` with a `Views` binding (`pcf.md`).

## Recipe 2: a `DatasetControl` + `Grid` with parameters → composition

```tsx
// 1.x
<DatasetControl context={context} parameters={{ Grid: dataset, Height: { raw: '480px' }, EnableEditing: { raw: true },
    SelectableRows: { raw: 'multiple' }, EnableQuickFind: { raw: true }, EnablePageSizeSwitcher: { raw: true }, LicenseKey: { raw: KEY } }}
    onGetControlComponent={props => <Grid {...props} />} />
// 2.x
import { createEditingModule, createFilteringModule, createLicenseModule, createRowSelectionModule, createSortingModule, DatasetControl, Grid, IDatasetControlStore, PcfApp } from '@talxis/base-controls'
import { MemoryDataProvider } from '@talxis/base-controls/data'

const GRID_MODULES = [createLicenseModule({ key: KEY }), createRowSelectionModule({ mode: 'multiple' }), createEditingModule(), createSortingModule(), createFilteringModule()]
const onLoad = (): IDatasetControlStore => ({ provider: new MemoryDataProvider({ dataSource: rows, metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'item' }, columns }) })
const Items = () => <DatasetControl.Root onLoad={onLoad} height='480px' stateKey='items'>
    <DatasetControl.Header><DatasetControl.Header.End><DatasetControl.Ribbon /><DatasetControl.QuickFind /></DatasetControl.Header.End></DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body><Grid.ClientSide modules={GRID_MODULES} enableOptionSetColors stateKey='grid' /></DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start><DatasetControl.PageSizeSwitcher /></DatasetControl.Footer.Start>
        <DatasetControl.Footer.End><DatasetControl.Pagination /></DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>
// in a PCF's updateView
ReactDOM.render(<PcfApp context={context} state={this._state}><Items /></PcfApp>, container)
```
Watch: create the provider inside `onLoad` (the control destroys it on reload/unmount) or pass `destroyProviderOnUnmount={false}`. A 1.x `new Dataset(provider)` wrapper is dropped: set sorting/filtering on the provider; `onDatasetItemOpened` → `grid.hooks.openRecord`. Kept state (columns, sort, page, search, selection) moved from `state.DatasetControlState` to `stateKey` under `PcfApp state`; call `context.mode.setControlState(state)` in `destroy` after unmounting.

| 1.x parameter | 2.x |
|---|---|
| `Grid` (dataset) | `onLoad` returns `{ provider }` |
| `Height`, `DestroyDatasetOnUnmount` | `DatasetControl.Root` `height`, `destroyProviderOnUnmount` |
| `EnableQuickFind`, `EnableCommandBar`, `EnableEditColumns`, `EnablePagination`, `EnablePageSizeSwitcher` | render `QuickFind`, `Ribbon`, `EditColumns`, `Pagination`, `PageSizeSwitcher` |
| `EnableRecordCount` | `DatasetControl.PageSizeSwitcher` `enableRecordCount`; `enablePageSizeChange={false}` shows the count without the menu |
| `EnableEditing`, `EnableAutoSave` | `createEditingModule({ enableAutoSave })` |
| `EnableSorting`, `EnableFiltering` | `createSortingModule()`, `createFilteringModule()` (off unless added) |
| `SelectableRows` | `createRowSelectionModule({ mode: 'single' \| 'multiple' })`; `'none'` = leave it out |
| `EnableGrouping`, `EnableGroupedColumnsPinning`, `DefaultExpandedGroupLevel` | `createGroupingModule({ pinGroupedColumns, defaultExpandedLevel })` (Enterprise) |
| `GroupingType` | the view's `grouping: { type: 'nested' \| 'flat' }`, returned by the store's `getView` |
| `EnableAggregation` | `createAggregationModule()` |
| `LicenseKey` | `createLicenseModule({ key })` |
| `InlineRibbonButtonIds` | `createInlineRibbonModule({ commandButtonIds, getRecordCommands })` |
| `EnableNavigation`, `EnableOptionSetColors`, `EnableZebra`, `RowHeight`, `MaxVisibleRows` | `Grid.ClientSide` props `enableNavigation`, `enableOptionSetColors`, `enableZebra`, `rowHeight`, `maxVisibleRows` |
| `EnableChangeEditor`, `EnableMultiEdit` | none (unused in 1.x) |
| none (2.x only) | `createCellRangeSelectionModule()` (drag across cells; `{ handle: { mode: 'fill' } }` adds the fill handle, which needs editing), `createClipboardModule()` (copy and paste cells) |

## Recipe 3: header and ribbon commands

```tsx
// 1.x
onOverrideComponentProps={() => ({ onRender: (p, render) => render({ ...p, onRenderHeader: (h, renderHeader) => renderHeader({ ...h,
    onRenderRibbonQuickFindWrapper: (w, renderWrapper) => renderWrapper({ ...w, onRenderRibbon: (r, renderRibbon) => renderRibbon({ ...r,
        onRenderCommandBar: (c, renderBar) => renderBar({ ...c, items: [...c.items.filter(i => i.key !== REFRESH_COMMAND_ID), addItem] }) }) }) }) }) })}
// 2.x
const FieldsRibbon = () => {
    const provider = useDataProvider()
    const onLoad = (ribbon: IRibbon): IRibbonCommand[] => {
        const ids = provider.getSelectedRecordIds()
        return [
            { id: 'add', label: 'Add field', icon: { name: 'Add' }, onExecute: addField },
            ...(ids.length ? [{ id: 'delete', label: 'Delete', icon: { name: 'Delete' }, onExecute: () => deleteFields(ids) }] : []),
        ]
    }
    return <DatasetControl.Ribbon onLoad={onLoad} enableRefresh={false} />
}
<DatasetControl.Header>
    <DatasetControl.Header.Start><MyFilters /></DatasetControl.Header.Start>
    <DatasetControl.Header.End><FieldsRibbon /><DatasetControl.QuickFind /></DatasetControl.Header.End>
</DatasetControl.Header>
```
Watch: commands are `IRibbonCommand` (`{ id, label, icon: { name }, onExecute }`), not Fluent `ICommandBarItemProps`; the ribbon reloads `onLoad` on every selection change. The 1.x ribbon loaded the host's commands through `provider.retrieveRecordCommand`; 2.x `DatasetControl.Ribbon` shows only `onLoad` + Save/Discard/Refresh. To add to every load from outside the part: `onSetup={control => control.ribbon.hooks.commands.add(commands => commands.push(…))}`. `onGetQuickFindProps` styling → `DatasetControl.QuickFind components`.

## Recipe 4: AG Grid props and column definitions

```tsx
// 1.x
onGetControlComponent={props => <Grid {...props} onOverrideComponentProps={agProps => ({ ...agProps, suppressRowHoverHighlight: true,
    onGridReady: e => { patchColumnDefs(e.api); agProps.onGridReady?.(e) } })} />}
// 2.x
const onSetup = (grid: IGrid) => {
    grid.hooks.agGridOptions.add(result => { result.options.suppressRowHoverHighlight = true })
    grid.columns.hooks.definitions.add(colDefs => {
        const name = colDefs.find(colDef => colDef.colId === 'name')
        if (name) name.pinned = 'left'
    })
    grid.rows.addRowClass('closed-row', ({ record }) => isClosed(record))
}
const onReady = (grid: IGrid) => grid.services.get('gridApi').ensureIndexVisible(0)
<Grid.ClientSide onSetup={onSetup} onReady={onReady} />
```
Watch: never patch `gridApi.setGridOption('columnDefs')`; the definitions hook runs on every load. Options AG Grid reads only at creation (`agGridInitialOptions`) and the ones it updates (`agGridOptions`) are typed apart. `rowClassRules` → `grid.rows.addRowClass`.

## Recipe 5: custom cell renderers (`Cell`, `ICellProps`) and record UI expressions

```tsx
// 1.x
export const PercentComplete = (props: ICellProps) => props.value.loading ? <Cell {...props} /> : <ProgressIndicator percentComplete={props.value.value / 100} />
colDef.cellRenderer = PercentComplete
record.expressions.ui.setLoadingExpression('percentcomplete', () => savingIds.has(record.getRecordId()))
record.expressions.ui.setCustomFormattingExpression('enddate', theme => …)
// 2.x
const progress: IGridCellRendererComponents = { columnControl: { onRender: (props, defaultRender) => {
    if (props.parameters.CellType.raw === 'editor') return defaultRender(props)
    const record = props.parameters.Record.raw
    return <ProgressIndicator percentComplete={Number(record.getValue('percentcomplete') ?? 0) / 100} description={record.getFormattedValue('percentcomplete') ?? ''} />
} } }
const AddButtonCell = (props: IGridCellParams) => <Grid.Cell.Root {...props}><Grid.Cell.Control><AddButton /></Grid.Cell.Control></Grid.Cell.Root>
const AddButton = () => { const record = useGridCell().getRecord(); return <button onClick={() => addTask(record)}>+</button> }
const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(colDefs => {
        const percent = colDefs.find(colDef => colDef.colId === 'percentcomplete')
        if (percent) percent.cellRendererParams = { ...percent.cellRendererParams, components: progress }
        colDefs.unshift(grid.columns.createUnboundColDef({ colId: 'add', headerName: '', maxWidth: 50, pinned: 'left', cellRenderer: AddButtonCell }))
    })
    grid.cells.hooks.loading.add((result, { record, columnName }) => { if (columnName === 'percentcomplete' && savingIds.has(record.getRecordId())) result.isLoading = true })
    grid.cells.hooks.theme.add((builder, { columnName, value, row }) => { if (row === 'record' && columnName === 'enddate' && value && new Date(value as Date) < new Date()) builder.tint(grid.fluentTheme.palette.red) })
    grid.cells.hooks.control.add((result, { columnName }) => { if (columnName === 'milestoneid') result.control.parameters.EnableNavigation = { raw: false } })
}
```
Watch: `ICellProps.value.value/.loading`, `record`, `baseColumn` → `props.parameters.Record.raw` in a slot, or `useGridCell()` (`getRecord()`, `isLoading()`, `getColumnName()`) / `useGridField()` inside `Grid.Cell.*`. Prefer the `columnControl` slot over replacing `cellRenderer`: lock, commands, validation and editor stay the grid's. `setControlParametersExpression` → `cells.hooks.control`; `setCustomControlComponentExpression` → `columnControl` slot. After the hook's input changes call `grid.cells.render(…)`.

## Recipe 6: `CheckList` → `Checklist`

```tsx
// 1.x
<PcfContextProvider context={context}><CheckList onInitialize={() => ({ data: items, columns, fieldMapping: { id: 'id', name: 'name', stackRank: 'stackrank', completed: 'isCompleted' } })}
    labels={{ newItemPlaceholder: 'New step...' }} height={height} enableEditing licenseKey={KEY} onDataChanged={items => this._onDataChanged(items)} /></PcfContextProvider>
// 2.x
import { Checklist, DatasetControl, IChecklistFieldMapping, LabelsProvider, sortChecklistProvider } from '@talxis/base-controls'
import { MemoryDataProvider } from '@talxis/base-controls/data'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'isCompleted' }
const Items = (props: IItemsProps) => {
    const provider = React.useMemo(() => new MemoryDataProvider({ dataSource: props.items, metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name' }, columns: props.columns }), [])
    React.useEffect(() => {
        const report = () => props.onDataChanged(provider.getRecords().map(record => record.toRawData()))
        const removers = [provider.addEventListener('onAfterRecordSaved', report), provider.addEventListener('onAfterRecordsDeleted', report)]
        return () => { removers.forEach(remove => remove()); provider.destroy() }
    }, [])
    return <LabelsProvider labels={{ 'checklist.newItemPlaceholder': 'New step...' }}>
        <DatasetControl.Root onLoad={() => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })} height={props.height} destroyProviderOnUnmount={false}>
            <DatasetControl.Body><Checklist.Root fieldMapping={FIELD_MAPPING} enableNavigation={false} /></DatasetControl.Body>
        </DatasetControl.Root>
    </LabelsProvider>
}
// in the PCF: <PcfApp context={context}><Items … /></PcfApp>
```
Watch: the `completed` column must be `TwoOptions` (`isCompleted` compares `'1'`); `enableEditing={false}` → `modules={[]}`; `licenseKey` → `modules={[createEditingModule({ enableAutoSave: true }), createLicenseModule({ key })]}`; `controlId` and `onReady(api)` are gone (`onSetup(grid)` / `onReady(grid)` hand the grid).

## Recipe 7: `Map` with a map provider → `Map.GoogleMaps` / `Map.Leaflet`

```tsx
// 1.x
<Map context={context} parameters={{ Dataset: dataset, MapProvider: createGoogleMapsProvider({ apiKey }),
    PinMetadata: { LatitudeAttributeName: 'lat', LongitudeAttributeName: 'lng' } }} />
// 2.x
<DatasetControl.Root onLoad={() => ({ provider: new MemoryDataProvider({ dataSource: sites, metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name' } }) })} height='480px'>
    <DatasetControl.Body>
        {apiKey
            ? <Map.GoogleMaps.Root apiKey={apiKey} fieldMapping={{ latitude: 'lat', longitude: 'lng' }} />
            : <Map.Leaflet.Root fieldMapping={{ latitude: 'lat', longitude: 'lng' }} />}
    </DatasetControl.Body>
</DatasetControl.Root>
```
Watch: a hand-written Leaflet `IMapProvider` is now `Map.Leaflet.Root` (import `leaflet/dist/leaflet.css` once); any other library is a `library` module under `Map.Root` (`map.md`). Pins open a popup; `Map` shadows the global `Map` constructor (alias it).

## Recipe 8: Edit columns customisation

```tsx
// 1.x
<EditColumnsBase ref={editColumnsRef} components={{ CommandBar: p => <components.CommandBar {...p} items={[...p.items, addCustomColumn]} />,
    SortableItemCommandBar: p => <components.SortableItemCommandBar {...p} farItems={[editItem(p.column), ...p.farItems]} /> }} />
editColumnsRef.current?.editColumnsModel.addColumn(column); editColumnsRef.current?.editColumnsModel.save()
// 2.x
const onSetup = (control: IDatasetControl) => {
    control.editColumns.hooks.commands.add((commands, session) => commands.push({ key: 'create', text: 'New column', iconName: 'Add',
        onExecute: async () => { const column = await customColumns.createColumn(); if (column) session.addColumn(column) } }))
    control.editColumns.hooks.columnCommands.add((commands, column) => {
        if (customColumns.isCustomColumn(column.name)) commands.push({ key: 'edit', text: 'Edit', iconName: 'Edit', iconOnly: true, onExecute: () => customColumns.editColumn(column.name) })
    })
}
<DatasetControl.Root onSetup={onSetup} …><DatasetControl.Header><DatasetControl.Header.End><DatasetControl.EditColumns /></DatasetControl.Header.End></DatasetControl.Header>…
```
Watch: commands are `IUiCommand`. `IEditColumnsRef` → `control.editColumns` (`open()`, `close()`, `save()`, `getSession()` → `addColumn`, `removeColumn`, `moveColumn`). `OptionCommandBar` (buttons inside the column picker's options) has no hook: draw them in the `columnSelector.onRenderOption` slot of `DatasetControl.EditColumns components`. There is no `remountColumnSelector()`.
