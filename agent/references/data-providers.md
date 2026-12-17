# Data providers

A data provider (`IDataProvider` from `@talxis/base-controls/data`) holds a set of records and everything about them: columns, metadata, sorting, filtering, search, paging, selection, grouping, totals and unsaved changes. It has no UI; every list control (DatasetControl, Grid, TaskGrid, Checklist, Map) reads it and writes back to it, so parts sharing one provider stay in step. Use `MemoryDataProvider` for arrays, `FetchXmlDataProvider` for Dataverse, or extend one for your own API.

## Imports

```ts
import { DataProvider, DataTypes, FetchXmlDataProvider, IColumn, IDataProvider, IRawRecord, IRecord, IRecordSaveOperationResult, IRetrievedData, MemoryDataProvider, Operators, TotalRow, Type } from '@talxis/base-controls/data'
import { createMemoryRecord, DatasetControl, useDataProvider, useDataProviderEvents, useDatasetControl, useEventEmitter, getSelectedOptions } from '@talxis/base-controls'
```

## Minimal usage

```tsx
import ReactDOM from 'react-dom'
import { Grid, App, createEditingModule, createRowSelectionModule, DatasetControl, useDataProviderEvents } from '@talxis/base-controls'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'
import { PrimaryButton, Text } from '@fluentui/react'

const LINES = [
    { lineid: 'desk', product: 'Standing desk', quantity: 4, unitprice: 640 },
    { lineid: 'chair', product: 'Ergonomic chair', quantity: 4, unitprice: 410 },
]

const createOrder = () => {
    const provider = new MemoryDataProvider({
        dataSource: LINES,
        metadata: { PrimaryIdAttribute: 'lineid', PrimaryNameAttribute: 'product', LogicalName: 'orderline', QuickFindColumns: ['product'] },
        columns: [
            { name: 'product', displayName: 'Product', dataType: DataTypes.SingleLineText },
            { name: 'quantity', displayName: 'Quantity', dataType: DataTypes.WholeNone },
            { name: 'unitprice', displayName: 'Unit price', dataType: DataTypes.Currency },
        ],
    })
    //validation and required level are set per record as it loads
    provider.addEventListener('onRecordLoaded', record => {
        record.expressions.setValidationExpression('quantity', () => ({ error: record.getValue('quantity') < 1, errorMessage: 'Order at least one.' }))
        record.expressions.setRequiredLevelExpression('product', () => 'required')
    })
    return provider
}

//draws again on each listed event
const Summary = () => {
    const provider = useDataProviderEvents(['onRecordsSelected', 'onRecordColumnValueChanged', 'onAfterSaved'])
    const unsaved = provider.getDirtyRecordIds().length
    return <>
        <Text>{provider.getSelectedRecordIds().length} selected</Text>
        <PrimaryButton text={`Save (${unsaved})`} disabled={unsaved === 0} onClick={async () => { await provider.save() }} />
    </>
}

const Order = () => <DatasetControl.Root onLoad={async () => ({ provider: createOrder() })} height='400px'>
    <DatasetControl.Body>
        <Grid.ClientSide modules={[createRowSelectionModule({ mode: 'multiple' }), createEditingModule()]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start><Summary /></DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>

ReactDOM.render(<App><Order /></App>, document.getElementById('root'))
```

## API

### Providers

| Provider | Records from | Sorts/filters/pages | Saves to |
|---|---|---|---|
| `new MemoryDataProvider(options)` | An array (`dataSource`) | In the browser | Back into the array |
| `new FetchXmlDataProvider({ fetchXml, loadAllRecords?, formatting? })` | A Dataverse table via FetchXML; needs `window.Xrm` (model-driven app or PCF) | Dataverse | Dataverse |
| `class X extends MemoryDataProvider` | Array, override `onRecordSave` etc. for your API | Browser | Your API |
| `class X extends DataProvider` | Your API, implement every abstract member | Your API | Your API |

### `MemoryDataProvider` options (`IMemoryDataProviderOptions`)

| Option | Type | Default | Notes |
|---|---|---|---|
| `dataSource` | `IRawRecord[] \| string` | — | Rows. A save replaces the record's object in this array and leaves the original object as it was, so read saved values from the array (`provider.getDataSource()`) |
| `metadata` | `IMemoryProviderEntityMetadata` | — | `PrimaryIdAttribute` required; also `PrimaryNameAttribute`, `LogicalName`, `QuickFindColumns: string[]`, `DisplayCollectionName`, `EntitySetName`. `DisplayCollectionName` (the plural name in the quick find placeholder `Search {{ collection }}...`, Edit columns and ribbon texts) is typed `DeepPartial<Xrm.Metadata.Label>` but read as a plain string: give a string with a cast, `DisplayCollectionName: 'Deals' as never`. A `{ UserLocalizedLabel }` object draws as `[object Object]` |
| `columns` | `IColumn[]` | `[]` | Columns shown until a view sets its own |
| `pageSize` | `number` | all rows on one page | |
| `sorting` | `SortStatus[]` | — | `{ name, sortDirection }`, `0` ascending, `1` descending |
| `filtering` | `FilterExpression` | — | `{ filterOperator: Type.And.Value, conditions: [{ attributeName, conditionOperator: Operators.Equal.Value, value }] }` |
| `searchQuery` | `string` | — | Matches `QuickFindColumns` (or `isPrimary` columns) that start with it; a leading `*` means contains |
| `formatting` | `IFormatting` | user settings of `window.Xrm` | Pass `usePcfContext().formatting` to follow the PCF context's culture |

### `IColumn`

| Field | Type | Notes |
|---|---|---|
| `name` | `string` | Key in the raw row |
| `dataType` | `DataType` | Use `DataTypes.*` |
| `displayName` | `string` | Header text; this is data, not a label: translate it yourself |
| `isPrimary` | `boolean` | Drawn as a link that opens the record; quick-find fallback. Set it only when a click opens something, such as a `Form` in a `Panel` |
| `isHidden` | `boolean` | Loaded but not shown |
| `order`, `visualSizeFactor` | `number` | Position; width in px |
| `disableSorting` | `boolean` | Default `true` only for multi-select option sets and action columns |
| `isVirtual` | `boolean` | Not in the data source; never fetched |
| `metadata` | `IAttributeMetadata` | `OptionSet: { Value, Label, Color }[]` (`Color`, a hex colour, is required by the type), `Targets: string[]` (lookups), `Precision`, `Behavior`, `IsValidForUpdate`, `CanBeGrouped`, `SupportedAggregations`, `SupportedFilterConditionOperators`, `HoursPerDay` |
| `aggregation` | `{ aggregationFunction, alias?, columnName? }` | `count`, `countcolumn`, `sum`, `avg`, `min`, `max` |
| `grouping` | `{ isGrouped, alias? }` | Group by this column |
| `controls` | `ICustomColumnControl[]` | Custom renderer/editor per column |

Metadata defaults filled in when you leave them out: editable (`IsValidForUpdate: true`) except File/Image, action and grouped columns; groupable except File/Image; filter operators by data type.

### Data types: raw value in, `record.getValue()` out

| `DataTypes.` | Put in the row | `getValue()` returns |
|---|---|---|
| `SingleLineText`, `SingleLineEmail`, `SingleLinePhone`, `SingleLineUrl`, `SingleLineTextArea`, `Multiple` | `string` | `string` |
| `WholeNone`, `Decimal`, `Currency`, `WholeDuration` (minutes), `WholeLanguage` (LCID), `WholeTimeZone` | `number` | `number` |
| `DateAndTimeDateOnly`, `DateAndTimeDateAndTime` | ISO string or `Date` | `Date` |
| `OptionSet` | `2` | `'2'` (string) |
| `MultiSelectOptionSet` | `[1, 4]` or `'1,4'` | `'1,4'` (string) |
| `TwoOptions` | `true` / `1` | `'1'` / `'0'` (string) |
| `LookupSimple`, `LookupOwner`, `LookupCustomer`, `LookupRegarding` | `[{ entityType, id, name }]` | `[{ etn, id: { guid }, name }]` |
| `File`, `Image` | `name`, `name.filename`, `name.filesizeinbytes`, `name.mimetype`, `name.fileurl` (`name.thumbnailurl` for images) | `{ fileName, fileSize, fileUrl, mimeType, ... }` |

`record.getFormattedValue(column)` returns the display string. `getSelectedOptions(value, column)` (base-controls) turns an option set / multi-select / two-options value into `{ label, value, color }[]`.

### `IDataProvider` (most used members)

| Member | Signature | Notes |
|---|---|---|
| `refresh` | `() => Promise<IRecord[]>` | Loads page 1 with current state; drops unsaved changes |
| `getRecords`, `getRecordsMap` | `() => IRecord[]`, `() => { [id]: IRecord }` | Current page |
| `getColumns`, `setColumns`, `getColumnsMap` | | `setColumns` takes effect on next load |
| `getMetadata`, `setMetadata` | | |
| `setSorting`, `getSorting` | `SortStatus[]` | Stores only; call `refresh()` |
| `setFiltering`, `getFiltering` | `FilterExpression \| null` | Stores only |
| `setSearchQuery`, `getSearchQuery` | `string` | Stores only |
| `getPaging()` | `{ pageNumber, pageSize, totalResultCount, hasNextPage, hasPreviousPage, loadNextPage(), loadPreviousPage(), loadExactPage(n), setPageSize(n), reset() }` | `load*` load immediately |
| `getSelectedRecordIds`, `setSelectedRecordIds`, `toggleSelectedRecordId`, `clearSelectedRecordIds` | | Fires `onRecordsSelected` |
| `save` | `(records?: IRecord[]) => Promise<IRecordSaveOperationResult[]>` | Dirty records; result `{ recordId, success, fields, errors?: { fieldName?, message }[] }` |
| `isDirty`, `getDirtyRecordIds`, `isValid`, `getInvalidRecordIds`, `clearChanges` | | Unsaved changes |
| `newRecord` | `(options?: { rawData?, index?, recordId?, position?: 'start' \| 'end' }) => IRecord` | Experimental and not supported: the record is not appended to the list. Add a record through a `Form`, as below |
| `deleteRecords` | `(ids: string[]) => Promise<{ success, results }>` | |
| `isLoading`, `isError`, `getErrorMessage`, `setError(error, message?)` | | |
| `addEventListener` | `(event, listener) => () => void` | Returns the remover; `removeEventListener` also exists |
| `setInterceptor` | `(name, (parameters, defaultAction) => result)` | Wrap `onRecordSave`, `onOpenDatasetItem`, `onGetAvailableColumns`, `columns`, ... without subclassing |
| `hooks.availableColumns.add(hook, priority?)` | `hook(columns: IColumn[], options?: { entityName? }) => void` | Columns offered by *Edit columns*; returns remover |
| `grouping.addGroupBy({ columnName, alias })`, `aggregation.addAggregation({ columnName, alias, aggregationFunction })` | | Group alias must be `<column>_group` |
| `createGroupedRecordDataProvider(group)` | `(IRecord) => IDataProvider` | A group's records |
| `requestRender`, `destroy`, `isDestroyed` | | |

### `IRecord` (most used)

`getRecordId()`, `getNamedReference()`, `getValue(col)`, `setValue(col, value)`, `getFormattedValue(col)`, `isDirty(col?)`, `isValid()`, `save()`, `clearChanges()`, `toRawData()`, `getColumns()`, `getField(col)`, `isNew()`, `isActive()`, `expressions.set{Validation|Value|FormattedValue|Disabled|RequiredLevel|Notifications|Loading|CurrencySymbol}Expression(col, fn)`.

### base-controls helpers

| Export | Signature | Notes |
|---|---|---|
| `useDataProvider()` | `() => IDataProvider` | The provider of the enclosing `DatasetControl`; throws outside one |
| `useDataProviderEvents(events)` | `(Array<keyof IDataProviderEventListeners>) => IDataProvider` | Same, and re-renders on each event; `events` read once at mount |
| `useDatasetControl<TData>()` | `() => IDatasetControl<TData>` | The control: `provider`, `getView()`, `reload()`, its parts (`ribbon`, `quickFind`, …) |
| `useEventEmitter(emitter, event \| events, callback)` | | Subscribe to any provider (or emitter) in a component; unsubscribes on unmount |
| `createMemoryRecord({ columns, data, metadata, save? })` | `=> IRecord` | One record in memory, for a `Form`; `save(record)` runs before the in-memory commit and blocks it on `success: false` |
| `getSelectedOptions(value, column)` | `=> ISelectedOption[]` | `{ label, value, color? }` |

`DatasetControl` props that matter here: `onLoad(control) => { provider } | { provider, getViews, getView }`, `destroyProviderOnUnmount` (default `true`), `stateKey`, `onSetup(control)`, `onReady(control)`.

## Extension points

### Events (`IDataProviderEventListeners`)

| Event | Signature |
|---|---|
| `onBeforeFirstDataLoaded`, `onFirstDataLoaded` | `() => void` (once) |
| `onBeforeNewDataLoaded`, `onNewDataLoaded` | `() => void` (every load) |
| `onLoading` | `(isLoading: boolean) => void` |
| `onError` | `(errorMessage: string, details?: any) => void` |
| `onRecordLoaded` | `(record: IRecord) => void` (also for added and saved records; register expressions here) |
| `onRecordColumnValueChanged` | `(record, columnName, newValue) => void` |
| `onRecordsSelected` | `(selectedRecordIds: string[]) => void` |
| `onPageSizeChanged` | `(pageSize: number) => void` |
| `onBeforeRecordSaved` / `onAfterRecordSaved` | `(record) => void` / `(result: IRecordSaveOperationResult) => void` |
| `onAfterSaved` | `(results: IRecordSaveOperationResult[]) => void` |
| `onAfterRecordsDeleted` | `(results: IRecordDeleteOperationResult[]) => void` |
| `onRecordCommandsRetrieved` | `(commands: ICommand[], options?) => void` |
| `onRenderRequested`, `onNestedProviderPagingLimitReached`, `onDestroyed` | `() => void` |

Load order: `onBeforeFirstDataLoaded` (first only) → `onLoading(true)` → `onBeforeNewDataLoaded` (records and their changes dropped) → `getDataAsync` → `onRecordLoaded` per row → `onLoading(false)` → `onFirstDataLoaded` (first only) → `onNewDataLoaded`.

### Your own `DataProvider` (abstract members)

| Member | Signature |
|---|---|
| `getDataAsync` | `(pageNumber, pageSize, previousPageNumber, event) => Promise<IRetrievedData>`; `{ data, totalRecordCount, hasNextPage }`; read `this.getSorting()`, `getFiltering()`, `getSearchQuery()` |
| `getDataSync` | same, sync (for `refreshSync()`); throw if unsupported |
| `onPreload` | `() => Promise<void>`; awaited by a DatasetControl before loading |
| `onRecordSave` | `(record) => Promise<IRecordSaveOperationResult>` |
| `onRecordsDelete` | `(ids) => Promise<{ success, results }>` |
| `onRecordCreate` | `(record, options?: { position }) => void` |
| `onRecordRawDataUpdate` | `(recordId, rawData) => void` |
| `onIsRecordActive` | `(recordId) => boolean` (inactive = read-only) |
| `onOpenDatasetItem` | `(entityReference, context?) => void` |
| `onGetQuickFindColumns` | `() => IColumn[]` |
| `onBulkEdit` | `(records) => Promise<boolean>` |
| `onGetAvailableColumns` | `(options?) => Promise<IColumn[]>` |
| `onGetAvailableRelatedColumns` | `() => Promise<IAvailableRelatedColumn[]>` |
| `onRetrieveRecordCommand` | `(defaultAction, options?) => Promise<ICommand[]>`; the record commands of a host ribbon; return `defaultAction(options)` when you have none |

Constructor contract: one argument, passed to `super(args)`; the provider calls its own constructor again with it to make copies (one per group).

## Recipes

**To show money in a currency other than the user's** (a `Currency` column; the symbol is per record):
```ts
provider.addEventListener('onRecordLoaded', record => {
    record.expressions.setCurrencySymbolExpression('amount', () => '€')
})
//a single record, such as one from createMemoryRecord
customer.expressions.setCurrencySymbolExpression('creditlimit', () => '€')
```
The user's own symbol and number format come from `App`'s `userSettings` (`setup.md`).

**To save through your API but keep sorting/paging in the browser:**
```ts
import { IRecord, IRecordSaveOperationResult, MemoryDataProvider } from '@talxis/base-controls/data'

class ProductsProvider extends MemoryDataProvider {
    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        try {
            await saveProduct(record.toRawData())
        } catch (error) {
            return { recordId: record.getRecordId(), success: false, fields: [], errors: [{ message: (error as Error).message }] }
        }
        //commits into the in-memory rows
        return super.onRecordSave(record)
    }
}
```

**To do the same without a subclass:**
```ts
provider.setInterceptor('onRecordSave', async (record, defaultAction) => {
    await saveProduct(record.toRawData())
    return defaultAction(record)
})
```

**To page, sort and search on your server:**
```ts
import { DataProvider, DataTypes, ICommand, IRecordSaveOperationResult, IRetrievedData } from '@talxis/base-controls/data'

class ServerProvider extends DataProvider {
    constructor(options: object) {
        super(options)
        this.setMetadata({ PrimaryIdAttribute: 'productid', PrimaryNameAttribute: 'name', LogicalName: 'product' })
        this.setColumns([{ name: 'name', displayName: 'Product', dataType: DataTypes.SingleLineText, isPrimary: true }])
        this.getPaging().setPageSize(25)
    }
    public async getDataAsync(pageNumber: number, pageSize: number): Promise<IRetrievedData> {
        const { items, total } = await fetchProducts({ page: pageNumber, size: pageSize, search: this.getSearchQuery() ?? '', sorting: this.getSorting() })
        return { data: items, totalRecordCount: total, hasNextPage: pageNumber * pageSize < total }
    }
    public getDataSync(): IRetrievedData { throw new Error('Not supported.') }
    public async onPreload() { }
    public onGetQuickFindColumns() { return this.getColumns().filter(column => column.isPrimary) }
    public onIsRecordActive() { return true }
    public onOpenDatasetItem() { }
    public async onGetAvailableColumns() { return this.getColumns() }
    public async onGetAvailableRelatedColumns() { return [] }
    public async onRecordSave(): Promise<IRecordSaveOperationResult> { throw new Error('Read-only.') }
    public async onRecordsDelete(): Promise<{ success: boolean, results: any[] }> { throw new Error('Read-only.') }
    public onRecordCreate() { throw new Error('Read-only.') }
    public onRecordRawDataUpdate() { throw new Error('Read-only.') }
    public async onBulkEdit(): Promise<boolean> { throw new Error('Read-only.') }
    public onRetrieveRecordCommand(defaultAction: () => Promise<ICommand[]>) { return defaultAction() }
}
```

**To load from Dataverse:**
```ts
const provider = new FetchXmlDataProvider({ fetchXml: `<fetch><entity name="account"><attribute name="name" /></entity></fetch>` })
//optional: take a saved view's columns, before the first load
provider.setViewId('00000000-0000-0000-0000-000000000000')
```

**To steer a provider from code (outside the grid):**
```tsx
const [tickets] = React.useState(createTickets)
React.useEffect(() => () => tickets.destroy(), [tickets])
const newestFirst = async () => { tickets.setSorting([{ name: 'createdon', sortDirection: 1 }]); await tickets.refresh() }
const highOnly = async () => {
    tickets.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'priority', conditionOperator: Operators.Equal.Value, value: '1' }] })
    await tickets.refresh()
}
//the page owns the provider, so the control must not destroy it
<DatasetControl.Root onLoad={async () => ({ provider: tickets })} destroyProviderOnUnmount={false}>{/* ... */}</DatasetControl.Root>
```

**To offer more columns in *Edit columns*:**
```ts
provider.hooks.availableColumns.add((columns, options) => {
    if (options?.entityName) return
    columns.push({ name: 'seats', displayName: 'Seats', dataType: DataTypes.WholeNone })
})
```

**To group and total:**
```ts
provider.setColumns(provider.getColumns().map(column =>
    column.name === 'owner' ? { ...column, grouping: { isGrouped: true } } :
    column.name === 'value' ? { ...column, aggregation: { aggregationFunction: 'sum' } } : column))
const groups = await provider.refresh()
//group value under owner_group, totals under value_sum, count under owner_count
const records = await provider.createGroupedRecordDataProvider(groups[0]).refresh()
```

**To read a total over every record:**
```ts
const totals = new TotalRow(provider)
await totals.refresh()
const sum = totals.getTotalRowRecord()?.getValue('value_sum')
totals.destroy()
```

**To add a record:** open a `Form` over a blank record (in a `Panel`, from a ribbon's *New* command); its save creates the record at your source, and the list reloads:
```ts
const draft = createMemoryRecord({
    columns: provider.getColumns(),
    data: { dealid: crypto.randomUUID(), name: '' },
    metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name' },
    save: async record => {
        await api.createDeal(record.toRawData())
        //the list shows the new record once it loads again
        await provider.refresh()
        return { recordId: record.getRecordId(), success: true, fields: [] }
    },
})
//<Form.Root onLoad={async () => ({ record: draft })}> inside a <Panel>
```

**To delete records:**
```ts
await provider.deleteRecords(provider.getSelectedRecordIds())
```
A `Grid` (and so `DatasetControl`'s body, `Checklist`, `TaskGrid`) drops the deleted rows and unselects them on `onAfterRecordsDeleted`; a control of your own listens to `provider.addEventListener('onAfterRecordsDeleted', results => …)` and redraws.

**To give a `Form` one record without a list:**
```ts
const record = createMemoryRecord({
    columns: [{ name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText }],
    data: { contactid: 'c1', name: 'Anna Novak' },
    metadata: { PrimaryIdAttribute: 'contactid', PrimaryNameAttribute: 'name' },
    save: async record => ({ recordId: record.getRecordId(), success: true, fields: [] }),
})
```

## Pitfalls

- **A primary column with nowhere to go.** `isPrimary` draws a link; with no `grid.hooks.openRecord` or host form behind it, a click does nothing. Leave `isPrimary` off and list the searched columns in `QuickFindColumns`.
- **`provider.newRecord()` is experimental and not supported.** The record it makes is not appended to the list. Add a record through a `Form` over `createMemoryRecord`, then `provider.refresh()`.
- **Option sets and two options read back as strings.** `getValue('status')` is `'3'`, a two-options value is `'1'`/`'0'`, a multi-select is `'1,4'`. Compare with `Number(record.getValue('status')) === 3` or `record.getValue('escalated') === '1'`.
- **Lookups read back as arrays** `[{ etn, id: { guid }, name }]`, not `{ entityType, id, name }`.
- **Setters do not load.** `setSorting`/`setFiltering`/`setSearchQuery` only store state; `await provider.refresh()` after them. `getPaging().loadNextPage()` loads at once.
- **Loading drops unsaved changes.** `refresh()` replaces the records. Inside a `DatasetControl` every load asks the user first; a bare provider does not.
- **Filter condition values.** Pass them as strings (`value: '1'`, `value: String(OPEN)`), matching how `getValue` reports option sets.
- **Provider destroyed under you.** A `DatasetControl` destroys the provider `onLoad` returned on unmount, reload and failed load. Keep one you share elsewhere with `destroyProviderOnUnmount={false}` and call `destroy()` yourself.
- **`useDataProvider()` outside a `DatasetControl` throws.** There is no standalone provider context; mount a `DatasetControl` around the parts, or subscribe directly with `useEventEmitter(provider, [...], rerender)`.
- **`useDataProviderEvents` list is fixed at mount.** Changing the array later does nothing.
- **A subclass constructor with a different signature breaks grouping.** The provider re-invokes its constructor with the original argument to make per-group copies.
- **Dates format in the wrong culture.** A provider formats with `window.Xrm`'s user settings unless given `formatting`; pass `usePcfContext().formatting`.
- **Lookups are display-only on a `MemoryDataProvider`.** The grid's lookup editor searches Dataverse and needs `window.Xrm` and a `FetchXmlDataProvider`.
- **Selection resets.** Every load after the first clears the selection (except on a group's provider).
