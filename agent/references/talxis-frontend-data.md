# Data: load, page, save and delete records

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers data providers: loading, paging, filtering, saving, creating, deleting.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

A data provider holds a list's records, columns, sorting, filter, search, pages and unsaved edits; every list control reads and saves through it. This file is for choosing or writing one. Columns, what a row holds for each data type, validation, events and the provider's members: `talxis-frontend-records.md`. The list around it: `talxis-frontend-dataset-control.md`.

## Show records held in memory

```tsx
import ReactDOM from 'react-dom'
import { App, createEditingModule, createFilteringModule, createSortingModule, DatasetControl, Grid } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, MemoryDataProvider } from '@talxis/frontend/data'
import type { IColumn, IRawRecord } from '@talxis/frontend/data'

const loans: IRawRecord[] = [
  { loanid: 'l1', name: 'Projector', status: 1, duedate: '2027-03-15', deposit: 1200, customer: [{ entityType: 'account', id: 'a1', name: 'Contoso' }] },
  { loanid: 'l2', name: 'Ladder', status: 2, duedate: null, deposit: 300, customer: [{ entityType: 'account', id: 'a2', name: 'Fabrikam' }] },
]

const columns: IColumn[] = [
  { name: 'name', displayName: 'Item', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
  { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: [{ Value: 1, Label: 'Out', Color: '#c19c00' }, { Value: 2, Label: 'Returned', Color: '#107c10' }] } },
  { name: 'duedate', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
  { name: 'deposit', displayName: 'Deposit', dataType: DataTypes.Currency },
  { name: 'customer', displayName: 'Customer', dataType: DataTypes.LookupSimple, metadata: { IsValidForUpdate: false } },
]

const load = async () => ({
  provider: new MemoryDataProvider({
    dataSource: loans,
    columns,
    metadata: { PrimaryIdAttribute: 'loanid', PrimaryNameAttribute: 'name', LogicalName: 'loan', QuickFindColumns: ['name', 'customer'] },
    sorting: [{ name: 'duedate', sortDirection: 0 }],
    pageSize: 50,
  }),
})

const Loans = () => <DatasetControl.Root onLoad={load} height='100%'>
  <DatasetControl.Header>
    <DatasetControl.Header.End><DatasetControl.Ribbon /><DatasetControl.QuickFind /></DatasetControl.Header.End>
  </DatasetControl.Header>
  <DatasetControl.Notifications />
  <DatasetControl.Body>
    <Grid.ClientSide modules={[createEditingModule(), createSortingModule(), createFilteringModule()]} />
  </DatasetControl.Body>
  <DatasetControl.Footer><DatasetControl.Footer.End><DatasetControl.Pagination /></DatasetControl.Footer.End></DatasetControl.Footer>
</DatasetControl.Root>

ReactDOM.render(<App><Loans /></App>, document.getElementById('root'))
```

- Create the provider in `onLoad`, the rows outside it. The control loads and destroys the provider.
- Numbers and dates follow the culture of `App`; when the provider needs `formatting`: `talxis-frontend-records.md`, "Formatting".
- List **every** key a row carries as a column, with `isHidden: true` if nobody should see it: a save drops the other keys from the row.
- A search reads `metadata.QuickFindColumns`, or without it the `isPrimary` columns. With neither it finds nothing.
- Without `pageSize` all rows are one page.

## Choose the provider

| Your records | Provider | Sorting, filter, search, pages, totals |
|---|---|---|
| An array | `MemoryDataProvider` | Browser |
| Your API or a code app service, up to a few thousand rows | `TableProvider` below: loaded whole, saved through the API. Least code | Browser |
| The same, more rows | `PagedTableProvider` below, or your own `DataProvider` | Server, only what you send it |
| Dataverse where a real `window.Xrm` exists: a PCF, a form, a web resource | `FetchXmlDataProvider` | Dataverse |
| One record for a form, no list | `createMemoryRecord` (`talxis-frontend-form.md`) | – |

## How a list in memory filters, searches and sorts

**Search** compares the text the user sees (`3/15/2027`, `$1,200.00`), ignores case and matches only from the **start of the value**: `lad` finds *Ladder*, `adder` does not, `*adder` does. To always search inside, give the provider this method:

```ts
class ContainsSearchProvider extends MemoryDataProvider {
  public getDataSync(...args: Parameters<MemoryDataProvider['getDataSync']>) {
    const query = this.getSearchQuery()
    //only while filtering: the search box shows this text
    this.setSearchQuery(query && !query.startsWith('*') ? `*${query}` : query)
    try {
      return super.getDataSync(...args)
    } finally {
      this.setSearchQuery(query)
    }
  }
}
```

The hint in the box still says "begins with": set the label `quickFind.columnsHintOperator` to `contains` (`talxis-frontend-localization.md`).

**Sorting**: choices by **label**, lookups by name, *Yes* before *No*. Blanks come last ascending and first descending. Sorting by an unknown column fails the load.

**Filters from code.** Nested `filters` and conditions on unknown columns are ignored.

```ts
provider.setFiltering({
  filterOperator: Type.And.Value,
  conditions: [
    { attributeName: 'name', conditionOperator: Operators.Like.Value, value: '%ladder%' },
    { attributeName: 'duedate', conditionOperator: Operators.OnOrBefore.Value, value: '2027-03-31' },
  ],
})
await provider.refresh()
```

| Column | Compares | Value to pass |
|---|---|---|
| Text | Ignores case, not accents | `Equal` the text. **Write the `%`**: `Like` `'%text%'`, `BeginsWith` `'text%'`, `EndsWith` `'%text'` |
| Number, money | Rounded to 1 or 2 decimals for `Equal` | A number or its text. `Between` `['1', '5']` **leaves out both ends** |
| Date, also with a time | The **day** in the user's time zone | `'2027-03-15'`, never with a time, for `On`, `OnOrAfter`, `OnOrBefore`; `Between` leaves out both days. `Equal` and `GreaterThan` do **nothing** on dates |
| | | `Today`, `ThisWeek` (from Sunday), `LastMonth`, …: `''`; `LastXDays`, `NextXDays`, `LastXMonths`: the count |
| Choice | The value; `Like`, `BeginsWith` the label | `Equal` `'2'`, `In` / `NotIn` `['1', '2']` |
| Choices | The chosen values | **Strings**: `ContainValues` `['1']`, `Equal` `['1', '2']` in ascending order |
| Yes/no | The value | `Equal` `'1'` or `'0'` |
| Lookup | The id; `Like` the name, and **case counts** | `Equal` the id; any of several: `ContainValues` `['a1', 'a2']`. `In` wants all of them in one lookup, so two customers picked in the grid's filter find nothing |
| Any | Has a value | `ContainsData`, `DoesNotContainData`: `''`. `DoesNotEqual` and `NotIn` include blank texts and choices, not blank numbers and dates |

## Code app: a small table

The generated services have these rules, and the helpers below follow them:

| Call | Returns | Mind |
|---|---|---|
| `getAll({ select, filter, orderBy, top, maxPageSize, skipToken })` | `{ success, data, error?, skipToken? }` | **500 rows**, or up to 5,000 with `maxPageSize`; the rest through `skipToken`, not `skip` |
| `get(id)`, `create(row)`, `update(id, changes)` | `{ success, data, error? }`, `data` is the full row | **Does not throw** when the server refuses |
| `delete(id)` | nothing | **Does not say when it was refused.** Look for the row with `get(id)` |

`error.message` can be a whole JSON body; show the `message` inside it. Do not edit the generated files. For any other API write an object with these five methods around `fetch`.

```ts
//table-provider.ts
import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'
import type { IColumn, IRawRecord, IRecord, IRecordSaveOperationResult } from '@talxis/frontend/data'

export interface IServiceQuery { select?: string[]; filter?: string; orderBy?: string[]; maxPageSize?: number; skipToken?: string }
export interface IServiceResult<T> { success: boolean; data: T; error?: { message: string; status?: number }; skipToken?: string; count?: number }
export interface ITableService {
  getAll(query?: IServiceQuery): Promise<IServiceResult<IRawRecord[]>>
  get(id: string): Promise<IServiceResult<IRawRecord>>
  create(row: object): Promise<IServiceResult<IRawRecord>>
  update(id: string, changes: object): Promise<IServiceResult<IRawRecord>>
  delete(id: string): Promise<unknown>
}
/** By column: the navigation property and the target's entity set. */
export interface ILookupTargets { [columnName: string]: { property: string; entitySet: string } }

const NUMBER_TYPES: string[] = [DataTypes.WholeNone, DataTypes.Decimal, DataTypes.Currency, DataTypes.WholeDuration]

export const getReason = (error?: { message: string }): string => {
  const message = error?.message ?? 'The server refused the request.'
  const inner = message.match(/"message"\s*:\s*("(?:[^"\\]|\\.)*")/)
  //a form draws it as HTML
  return (inner ? JSON.parse(inner[1]) as string : message).replace(/</g, '‹')
}

/** A row of the service as a raw record, with numbers that came as text. */
export const toRow = (row: IRawRecord, columns: IColumn[]): IRawRecord => {
  const result = { ...row }
  for (const { name, dataType } of columns) {
    if (typeof row[name] === 'string' && NUMBER_TYPES.includes(dataType!)) {
      result[name] = row[name] === '' ? null : Number(row[name])
    }
  }
  return result
}

/** The changed values of a record as the service takes them. */
export const toChanges = (record: IRecord, lookups: ILookupTargets = {}): IRawRecord => {
  const raw = record.toRawData()
  const changes: IRawRecord = {}
  for (const field of record.getFields().filter(field => field.isDirty())) {
    const { name } = field.getColumn()
    const target = lookups[name]
    const id = target && field.getValue()?.[0]?.id.guid
    if (target) changes[`${target.property}@odata.bind`] = id ? `/${target.entitySet}(${id})` : null
    else changes[name] = raw[name]
  }
  return changes
}

export const readAll = async (service: ITableService, columns: IColumn[], query?: IServiceQuery): Promise<IRawRecord[]> => {
  const rows: IRawRecord[] = []
  let skipToken: string | undefined
  do {
    const page = await service.getAll({ ...query, maxPageSize: 5000, skipToken })
    if (!page.success) throw new Error(getReason(page.error))
    rows.push(...page.data.map(row => toRow(row, columns)))
    skipToken = page.skipToken
  } while (skipToken)
  return rows
}

/** Sends the changes, then shows the row as the server stored it. */
export const saveRow = async (service: ITableService, record: IRecord, lookups?: ILookupTargets): Promise<IRecordSaveOperationResult> => {
  const recordId = record.getRecordId()
  const provider = record.getDataProvider()
  const { success, data, error } = await service.update(recordId, toChanges(record, lookups))
  if (!success) return { recordId, success: false, fields: [], errors: [{ message: getReason(error) }] }
  const stop = provider.addEventListener('onAfterRecordSaved', result => {
    if (result.recordId !== recordId) return
    stop()
    if (!record.isDirty()) record.setRawData({ ...record.getRawData(), ...toRow(data, provider.getColumns()) })
  })
  return { recordId, success: true, fields: [] }
}

export const deleteRows = async (service: ITableService, recordIds: string[]) => {
  const results = await Promise.all(recordIds.map(async recordId => {
    await service.delete(recordId)
    //a refused delete is silent, so only a row that is not found counts as deleted
    const { success, error } = await service.get(recordId)
    const isDeleted = !success && error?.status === 404
    return { recordId, success: isDeleted, errorMessage: isDeleted ? undefined : 'The server did not delete this record.' }
  }))
  return { success: results.every(result => result.success), results }
}

/** A table held in memory; saves and deletes go to the service. */
export abstract class TableProvider extends MemoryDataProvider {
  protected abstract readonly service: ITableService
  protected readonly lookups: ILookupTargets = {}

  public async onRecordSave(record: IRecord) { return saveRow(this.service, record, this.lookups) }

  public async onRecordsDelete(recordIds: string[]) {
    const answer = await deleteRows(this.service, recordIds)
    await super.onRecordsDelete(answer.results.filter(result => result.success).map(result => result.recordId))
    return answer
  }
}
```

A list over it. `Cts_loansService` is the generated service, from `'../generated'`:

```ts
const columns: IColumn[] = [
  { name: 'cts_name', displayName: 'Item', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
  { name: 'cts_quantity', displayName: 'Quantity', dataType: DataTypes.WholeNone },
  { name: 'cts_duedate', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
  //the attribute's name, though the row carries it as _cts_customerid_value
  { name: 'cts_customerid', displayName: 'Customer', dataType: DataTypes.LookupSimple, metadata: { IsValidForUpdate: false } },
]
const metadata = { PrimaryIdAttribute: 'cts_loanid', PrimaryNameAttribute: 'cts_name', LogicalName: 'cts_loan', QuickFindColumns: ['cts_name', 'cts_customerid'] }

class LoansProvider extends TableProvider {
  protected readonly service = Cts_loansService
  protected readonly lookups = { cts_customerid: { property: 'cts_CustomerId', entitySet: 'accounts' } }
}
```

```tsx
const load = async () => ({
  provider: new LoansProvider({ dataSource: await readAll(Cts_loansService, columns), columns, metadata }),
})

//over memory the ribbon's Refresh does not read the table again
const onSetup = (control: IDatasetControl) => {
  control.ribbon.hooks.commands.add(commands => {
    const refresh = commands.find(command => command.id === DATASET_CONTROL_RIBBON_COMMAND_IDS.refresh)
    if (refresh) refresh.onExecute = () => control.reload()
  })
}

export const LoansPage = () => <DatasetControl.Root onLoad={load} onSetup={onSetup} height='100%'>
  <DatasetControl.Header><DatasetControl.Header.End><DatasetControl.Ribbon /></DatasetControl.Header.End></DatasetControl.Header>
  <DatasetControl.Notifications />
  <DatasetControl.Body><Grid.ClientSide modules={[createEditingModule({ enableAutoSave: true })]} /></DatasetControl.Body>
</DatasetControl.Root>
```

- **The generated models type numbers and money as `string`**; `toRow` makes them numbers. A number left as text sorts wrongly, fails the load when filtered, and stops every save of its row with *"Invalid number format."*
- A date column's `Behavior` is `<Behavior>` of the attribute in the table's `Entity.xml` in the data-model solution: `1` user local, `2` date only, `3` time zone independent. User-local values come in UTC (`2026-01-10T05:00:00Z`), also when only the date shows; date-only ones as `2026-01-10`.
- An editable lookup must be in `lookups` (also in `toChanges(record, lookups)`), or its change is not sent. `property` is its schema name; case counts.
- A provider copies itself for groups and totals with its one constructor argument. Give a subclass no second parameter and no required option; keep the service in a field.

## Code app: a big table

The provider sends its page, sorting, filter and search to the server as OData. What it does not declare comes from `table-provider.ts`.

```ts
import { DataProvider, Operators as O } from '@talxis/frontend/data'
import type { IColumn, IDataProviderOptions, IRawRecord, IRecord, IRetrievedData } from '@talxis/frontend/data'

//OData by operator: P is the property, V the value
type Filters = { [operator: number]: string }
const BLANK: Filters = { [O.ContainsData.Value]: 'P ne null', [O.DoesNotContainData.Value]: 'P eq null' }
const SAME: Filters = { ...BLANK, [O.Equal.Value]: 'P eq V', [O.DoesNotEqual.Value]: 'P ne V' }
const TEXT: Filters = { ...SAME, [O.Like.Value]: 'contains(P,V)', [O.NotLike.Value]: 'not contains(P,V)', [O.BeginsWith.Value]: 'startswith(P,V)', [O.EndsWith.Value]: 'endswith(P,V)' }
const NUMBER: Filters = { ...SAME, [O.GreaterThan.Value]: 'P gt V', [O.GreaterThanOrEqual.Value]: 'P ge V', [O.LessThan.Value]: 'P lt V', [O.LessThanOrEqual.Value]: 'P le V' }
const onDay = (name: string) => `Microsoft.Dynamics.CRM.${name}(PropertyName='P',PropertyValue=V)`
const DATE: Filters = { ...BLANK, [O.On.Value]: onDay('On'), [O.OnOrAfter.Value]: onDay('OnOrAfter'), [O.OnOrBefore.Value]: onDay('OnOrBefore') }

const getFilters = (dataType = ''): Filters => {
  if (/^(SingleLine|Multiple)/.test(dataType)) return TEXT
  if (/^DateAndTime/.test(dataType)) return DATE
  if (/^(Currency|Decimal|Whole)/.test(dataType)) return NUMBER
  return dataType === 'MultiSelectPicklist' ? BLANK : SAME
}
const quote = (value: unknown) => `'${String(value).replace(/'/g, "''")}'`
const toLiteral = (dataType: string, value: unknown) => {
  if (dataType === 'TwoOptions') return String(`${value}` === '1')
  return /^(SingleLine|Multiple|DateAndTime)/.test(dataType) ? quote(value) : `${value}`
}
const write = (template: string, property: string, value: string) => {
  //the grid sends '%text%', 'text%' and '%text'
  const text = template.includes('(P,') ? value.replace(/^'%|%'$/g, "'") : value
  return template.replace(/\b[PV]\b/g, letter => letter === 'P' ? property : text)
}

export abstract class PagedTableProvider extends DataProvider {
  protected abstract readonly service: ITableService
  protected readonly lookups: ILookupTargets = {}
  private _query = ''
  //the token that opens each page; the first needs none
  private _tokens: (string | undefined)[] = [undefined]

  constructor(options: IDataProviderOptions & { columns: IColumn[]; metadata: object; pageSize?: number }) {
    super(options)
    this.setMetadata(options.metadata)
    this.setColumns(options.columns)
    this.getPaging().setPageSize(options.pageSize ?? 50)
  }

  //the grid offers only the filters this can send, and no groups or totals
  public setColumns(columns: IColumn[]): void {
    super.setColumns(columns.map(column => ({
      ...column,
      metadata: { ...column.metadata, SupportedFilterConditionOperators: Object.keys(getFilters(column.dataType)).map(Number), CanBeGrouped: false, SupportedAggregations: [] } as IColumn['metadata'],
    })))
  }

  public async getDataAsync(pageNumber: number, pageSize: number): Promise<IRetrievedData> {
    const sorting = this.getSorting().map(({ name, sortDirection }) => `${this._getProperty(name)} ${sortDirection === 1 ? 'desc' : 'asc'}`)
    const query = { filter: this._getFilter(), orderBy: [...sorting, this.getMetadata().PrimaryIdAttribute], maxPageSize: pageSize, count: true }
    if (pageNumber === 1 || this._query !== JSON.stringify(query)) {
      this._query = JSON.stringify(query)
      this._tokens = [undefined]
    }
    //a page past the known ones is reached through those before it
    let current = Math.min(pageNumber, this._tokens.length)
    let page = await this._read(query, current)
    while (page.skipToken && current < pageNumber) {
      this._tokens[current++] = page.skipToken
      page = await this._read(query, current)
    }
    if (page.skipToken) this._tokens[current] = page.skipToken
    return {
      data: page.data.map((row: IRawRecord) => toRow(row, this.getColumns())),
      hasNextPage: !!page.skipToken,
      //Dataverse stops counting at 5000; -1 shows as "5000+"
      totalRecordCount: page.count! >= 5000 ? -1 : page.count!,
    }
  }

  public async onRecordSave(record: IRecord) { return saveRow(this.service, record, this.lookups) }
  public async onRecordsDelete(recordIds: string[]) { return deleteRows(this.service, recordIds) }
  public onGetQuickFindColumns() { return this.getColumns().filter(({ name }) => this.getMetadata().QuickFindColumns.includes(name)) }
  public getDataSync(): IRetrievedData { throw new Error('Load this provider with refresh().') }
  public async onPreload() { }
  public onRecordCreate() { }
  public onRecordRawDataUpdate() { }
  public onIsRecordActive() { return true }
  public onOpenDatasetItem() { }
  public async onBulkEdit() { return false }
  public async onGetAvailableColumns() { return [] }
  public async onGetAvailableRelatedColumns() { return [] }

  private async _read(query: IServiceQuery, pageNumber: number) {
    const page = await this.service.getAll({ ...query, skipToken: this._tokens[pageNumber - 1] })
    if (!page.success) throw new Error(getReason(page.error))
    return page
  }

  private _getFilter(): string | undefined {
    const parts = (this.getFiltering()?.conditions ?? []).map(({ attributeName, conditionOperator, value }) => {
      const property = this._getProperty(attributeName)
      const dataType = this.getColumnsMap()[attributeName]?.dataType ?? ''
      const values = (Array.isArray(value) ? value : [value]).map(item => toLiteral(dataType, item))
      //several choices or lookups at once
      if (conditionOperator === O.In.Value) return `(${values.map(item => write('P eq V', property, item)).join(' or ')})`
      if (conditionOperator === O.NotIn.Value) return `(${values.map(item => write('P ne V', property, item)).join(' and ')})`
      return write(getFilters(dataType)[conditionOperator], property, values[0])
    })
    const text = this.getSearchQuery()
    if (text) {
      parts.push(`(${this.getQuickFindColumns().map(({ name }) => `contains(${name},${quote(text)})`).join(' or ')})`)
    }
    return parts.join(' and ') || undefined
  }

  private _getProperty(columnName: string): string {
    return this.lookups[columnName] ? `_${columnName}_value` : columnName
  }
}
```

Use it like the small one, without `dataSource` and `onSetup`: `new LoansProvider({ columns, metadata })`. `QuickFindColumns` may name only text columns. Put `DatasetControl.Pagination` in the footer.

An API with page numbers needs no tokens: send `pageNumber` and `pageSize`. Without a `totalRecordCount` the footer shows no page count and *Next* still works.

## Saving

| Mode | When `onRecordSave` runs |
|---|---|
| `createEditingModule()` | On the ribbon's **Save** (`provider.save()`): once per changed record, all at the same time |
| `createEditingModule({ enableAutoSave: true })` | After every committed cell; a paste or fill saves each record once |
| `Form` over a record of the list | On the form's Save (`talxis-frontend-form.md`) |

A record with an invalid value is not sent. A change made while its record saves goes with the next save.

**The service does not throw when the server refuses a save, it returns `success: false` with an `error`: return that from `onRecordSave` as `success: false` with `errors`, or throw, or the grid shows the save as done.**

| `onRecordSave` | The user sees | The value |
|---|---|---|
| returns `{ recordId, success: true, fields: [] }` | A green check for two seconds | Is the saved one |
| returns `success: false, errors: [{ fieldName?, message }]` | A red icon at the start of the row; a click lists the messages, each under the column of its `fieldName` | Stays in the cell, unsaved; the next save sends it again |
| throws an `Error` | The same with its message; a thrown plain object shows as `[object Object]` | The same |

Prefer returning: it names fields and gives several reasons. `record.save()` and `provider.save()` resolve with these results, also when refused. Reasons above the grid: `talxis-frontend-dataset-control.md`, "Where failures show".

**Values the server computes**: `saveRow` above puts the returned row into the record in `onAfterRecordSaved`. In `onRecordSave` it is too early: a value the server changed counts as a new edit. For a value the browser can compute use `setValueExpression` (`talxis-frontend-records.md`, "Rules for each record").

**Save in a subclass, not with `setInterceptor('onRecordSave', …)`**: a record inside a group skips interceptors, saves in memory only and shows as saved.

## Show a new record in the list

Edit it in a `Form` over a `createMemoryRecord` (`talxis-frontend-dataset-control.md`, "Open a record in a side panel"), whose `save` creates the row:

```tsx
const DEFAULTS = { cts_status: 100000000 }

const createLoanDraft = (onCreated: (row: IRawRecord) => void) => createMemoryRecord({
  columns,
  //a draft needs an id too
  data: { cts_loanid: crypto.randomUUID(), ...DEFAULTS },
  metadata,
  save: async record => {
    //only changed values are sent, so the defaults go in by hand
    const { success, data, error } = await Cts_loansService.create({ ...DEFAULTS, ...toChanges(record) })
    if (success) onCreated(toRow(data, columns))
    return { recordId: record.getRecordId(), success, fields: [], errors: success ? undefined : [{ message: getReason(error) }] }
  },
})
```

Then show the row. A server's provider only needs `await provider.refresh()`. In memory, add it to the rows and refresh; a refresh drops unsaved edits, so with any add only the one row:

```ts
const showNewRow = async (grid: IGrid, row: IRawRecord) => {
  const { provider } = grid
  if (!provider.isDirty()) {
    provider.setDataSource([...provider.getDataSource(), row])
    await provider.refresh()
    return
  }
  const record = provider.newRecord({ rawData: row, recordId: row.cts_loanid })
  const gridApi = grid.services.get('gridApi')
  gridApi.applyTransaction({ add: [record] })
  gridApi.ensureNodeVisible(record)
}
```

- `grid` comes from the grid's `onSetup`.
- **Never `push` into the array the provider has**: the load fails with *"Record ID not found"*. Hand it a new one.
- `newRecord` puts the row at the end until the next load. In a grouped list `await provider.save()` first and refresh.

## Delete records

`const { results } = await provider.deleteRecords(ids)` calls `onRecordsDelete`; deleted rows leave the list. **Nobody shows an `errorMessage`**: read `results` and tell the user (a ribbon command: `talxis-frontend-dataset-control.md`, "Act on the selected records"). Refresh a paged list afterwards: its total is wrong.

Saves change the array you gave a `MemoryDataProvider`, deletions do not. Take `provider.getDataSource()` back, or the row returns on the next `onLoad`.

## Read again after a change made elsewhere

`provider.refresh()` asks a server provider's API again. Over memory it only filters and sorts the rows it has: call `control.reload()`, which runs `onLoad`. In a `DatasetControl` both ask about unsaved edits first; a bare provider drops them. For one row: `provider.getRecordsMap()[id].setRawData(row)`, which drops that row's edits.

## When a load fails

An error thrown in `onLoad`, as `readAll` does, is shown as it is. For one thrown in `getDataAsync` the user reads *"Error: Failed to retrieve data. Please contact your system administrator."*; your message is only in the details of a failed first load. To show it always, keep it in a field and pass it to `super.setError(isError, message)` in an override. Two rows with the same id, or a row without one, fail the load too.

## Dataverse with FetchXML

`FetchXmlDataProvider` needs the real `window.Xrm`. It works in a PCF, a form script or a web resource, **not in a code app**.

```ts
const FETCH_XML = `<fetch count="50">
  <entity name="account">
    <attribute name="accountid" /><attribute name="name" /><attribute name="revenue" />
    <order attribute="name" />
  </entity>
</fetch>`

const load = async () => ({ provider: new FetchXmlDataProvider({ fetchXml: FETCH_XML }) })
```

- Columns come from the attributes and the table's metadata. `provider.setViewId(id)` before the load takes a saved view's columns.
- `count` is the page size, 10 without it. `loadAllRecords: true` reads every page.
- Search uses the table's quick find view. Dates and multi-select choices cannot be grouped; totals work up to 50,000 rows.
- It saves the changed values only and shows the server's reason for a refusal.
