# Records, columns, values and formatting

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers columns, data types and their values, records, validation, computed values, provider events and members, and formatting.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

A list's columns say what each value is; its records hold, check and format the values. Read this file to define columns, to read or change a value in code, to compute or check values, and to show any date, amount or number. For loading and saving read `talxis-frontend-data.md`, for the grid's own rules and cells `talxis-frontend-grid-customize.md`.

## Compute, check and total values

```tsx
import ReactDOM from 'react-dom'
import { Text } from '@fluentui/react'
import { App, createEditingModule, DatasetControl, Grid, useDataProviderEvents, usePcfContext } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, MemoryDataProvider } from '@talxis/frontend/data'
import type { IColumn, IRawRecord, IRecord } from '@talxis/frontend/data'

const orders: IRawRecord[] = [
  { orderid: 'o1', product: 'Paper', quantity: 4, unitprice: 12.5, status: 1, shippedon: null },
  { orderid: 'o2', product: 'Toner', quantity: 1, unitprice: 89, status: 2, shippedon: '2027-02-10' },
]

const columns: IColumn[] = [
  { name: 'product', displayName: 'Product', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2, MaxLength: 100 } },
  { name: 'quantity', displayName: 'Quantity', dataType: DataTypes.WholeNone, metadata: { MinValue: 0 } },
  { name: 'unitprice', displayName: 'Unit price', dataType: DataTypes.Currency, metadata: { Precision: 2 } },
  { name: 'total', displayName: 'Total', dataType: DataTypes.Currency, metadata: { IsValidForUpdate: false } },
  { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: [{ Value: 1, Label: 'Open', Color: '#c19c00' }, { Value: 2, Label: 'Shipped', Color: '#107c10' }] } },
  { name: 'shippedon', displayName: 'Shipped on', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
]

const isShipped = (record: IRecord) => record.getValue('status') === '2'
const getTotal = (record: IRecord) => Number(record.getValue('quantity')) * Number(record.getValue('unitprice'))

const addRules = (record: IRecord) => {
  const { expressions } = record
  expressions.setValueExpression('total', () => getTotal(record))
  expressions.setValidationExpression('quantity', () => ({ error: Number(record.getValue('quantity')) < 1, errorMessage: 'Order at least one.' }))
  expressions.setRequiredLevelExpression('shippedon', () => isShipped(record) ? 'required' : 'none')
  expressions.setDisabledExpression('unitprice', () => isShipped(record))
}

const load = async () => {
  const provider = new MemoryDataProvider({ dataSource: orders, columns, metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'product', LogicalName: 'order' } })
  provider.addEventListener('onRecordLoaded', addRules)
  return { provider }
}

const PageTotal = () => {
  const provider = useDataProviderEvents(['onNewDataLoaded', 'onRecordColumnValueChanged'])
  const { formatting } = usePcfContext()
  const total = provider.getRecords().reduce((sum, record) => sum + getTotal(record), 0)
  return <Text>Total {formatting.formatCurrency(total, 2)}</Text>
}

const Orders = () => <DatasetControl.Root onLoad={load} height='100%'>
  <DatasetControl.Header><DatasetControl.Header.End><DatasetControl.Ribbon /></DatasetControl.Header.End></DatasetControl.Header>
  <DatasetControl.Body><Grid.ClientSide modules={[createEditingModule()]} /></DatasetControl.Body>
  <DatasetControl.Footer><DatasetControl.Footer.Start><PageTotal /></DatasetControl.Footer.Start></DatasetControl.Footer>
</DatasetControl.Root>

ReactDOM.render(<App><Orders /></App>, document.getElementById('root'))
```

## Define a column

| `IColumn` | Meaning |
|---|---|
| `name` | The key in the row |
| `dataType` | A `DataTypes.…`; it picks the cell, the editor, the filter and the format |
| `displayName` | The header. It is data, not a label of the library: translate it yourself |
| `isHidden` | Loaded and saved, not shown |
| `visualSizeFactor`, `order` | Width in pixels; position |
| `isPrimary` | Drawn as a link that opens the record. Set it only when a click opens something |
| `disableSorting` | `true` by itself only for multi-select choices |
| `isVirtual` | Not in the data source |
| `grouping`, `aggregation` | `{ isGrouped: true }`; `{ aggregationFunction: 'sum' }`, or `count`, `countcolumn`, `avg`, `min`, `max` |

| `metadata` | Meaning |
|---|---|
| `RequiredLevel` | `1` or `2`: required. Other numbers do nothing |
| `IsValidForUpdate` | `false` makes the column read-only. Editable without it, except files and images |
| `MaxLength` | Checked for `SingleLineText` only |
| `MinValue`, `MaxValue` | Checked for `WholeNone` and `Decimal`, **not for `Currency`** |
| `Precision` | Decimals shown |
| `OptionSet` | `{ Value, Label, Color }[]`, for `OptionSet`, `MultiSelectOptionSet` and `TwoOptions` (`Value` `1` and `0`) |
| `Behavior` | What a stored date means, a `DateTimeBehavior`; see below |
| `Targets` | Table names of a lookup |
| `HoursPerDay` | Hours in a day of a duration |
| `CanBeGrouped`, `SupportedAggregations`, `SupportedFilterConditionOperators` | What the grid offers, by data type when left out; `[]` or `false` turns it off |

## What each data type holds

| `DataTypes.` | In the row | `record.getValue()` | `record.toRawData()` |
|---|---|---|---|
| `SingleLineText`, `SingleLineEmail`, `SingleLinePhone`, `SingleLineUrl`, `SingleLineTextArea`, `Multiple` | `'text'` | `'text'` | `'text'` |
| `WholeNone`, `Decimal`, `Currency`, `WholeDuration` (minutes), `WholeLanguage` (LCID), `WholeTimeZone` | `12.5`, **a number, never text** | `12.5` | `12.5` |
| `OptionSet` | `2` | **`'2'`** | `2` |
| `TwoOptions` | `true` or `1`, **not `'true'`** | **`'1'`** or `'0'` | `true` |
| `MultiSelectOptionSet` | `[1, 4]` or `'1,4'` | **`'1,4'`** | `'1,4'` |
| `DateAndTimeDateOnly`, `DateAndTimeDateAndTime` | `'2027-03-15'`, `'2027-03-15T13:30:00Z'` | `Date` | By `Behavior`, below |
| `LookupSimple`, `LookupCustomer`, `LookupOwner`, `LookupRegarding` | An array or three keys, below | `[{ etn, id: { guid }, name }]` | The array of `getValue()`, or the three keys |
| `File`, `Image` | `name`, `name.filename`, `name.filesizeinbytes`, `name.mimetype`, `name.fileurl`, for images `name.thumbnailurl` | `{ fileName, fileSize, fileUrl, mimeType }` | – |

An empty value is `null`, a cleared lookup can also be `[]`. `setValue` takes what `getValue` returns; a choice may be a number, a yes/no a boolean, a lookup `[{ entityType, id, name }]`.

**Choices compare as text**: `record.getValue('status') === '2'`. `getSelectedOptions(value, column)` from `@talxis/frontend` turns a value into `{ label, value, color }[]`.

**Dates.** `Behavior` decides whether the day can shift between time zones:

| `Behavior` | The row holds | The user sees | A save writes |
|---|---|---|---|
| `DateTimeBehavior.UserLocal` (`1`, also when left out) | UTC, `'2026-01-10T05:00:00Z'` | That moment in the user's time zone | UTC |
| `DateTimeBehavior.DateOnly` (`2`) | `'2026-01-10'` | The same day everywhere | `'2026-01-10'` |
| `DateTimeBehavior.TimeZoneIndependent` (`3`) | The date and time as written | The same everywhere | The same |

A `'2026-01-10'` in a column **without** `DateOnly` is read as midnight UTC: west of it the user sees January 9, and a save writes a time. Where a code app finds the `Behavior`: `talxis-frontend-data.md`, "Code app: a small table".

**Lookups.** For your own data write the array: `customer: [{ entityType: 'account', id: 'a1', name: 'Contoso' }]`. A row from Dataverse or a generated service holds the same lookup as `_customer_value`, `_customer_value@Microsoft.Dynamics.CRM.lookuplogicalname` and `_customer_value@OData.Community.Display.V1.FormattedValue`; the column is named `customer` and the record reads the three keys. An id or an object under `customer` fails. The grid's lookup editor searches Dataverse, so without `window.Xrm` show lookups with `IsValidForUpdate: false`.

**From a service's row and back**: `toRow` and `toChanges` in `talxis-frontend-data.md` do it: numbers that came as text become numbers, only changed fields go out in the `toRawData()` shape, lookups as `@odata.bind`.

## Read and change a record

| Member | Notes |
|---|---|
| `getRecordId()`, `getNamedReference()`, `getDataProvider()` | |
| `getValue(name)`, `getFormattedValue(name)` | `null` for a column the provider does not have |
| `setValue(name, value)` | An unsaved edit. Throws for an unknown column |
| `isDirty(name?)`, `clearChanges()` | |
| `getFields().filter(field => field.isDirty())` | **What changed**: `field.getColumn().name`, `field.getValue()` |
| `toRawData()`, `getRawData()` | The row with the unsaved edits; the row as loaded |
| `setRawData(row)` | Replaces the row and drops the record's edits. A grid shows it after `grid.cells.render({ recordIds: [id] })` |
| `isValid()`, `getField(name).isValid()` | A boolean; `{ error, errorMessage }` |
| `getField(name).isDisabled()`, `.getRequiredLevel()` | With the record's rules |
| `save()` | `{ recordId, success, fields, errors? }` (`talxis-frontend-data.md`, "Saving") |
| `isNew()`, `isActive()`, `isSaving()` | An inactive record is read-only |

`createMemoryRecord({ columns, data, metadata, save? })` from `@talxis/frontend` makes one record without a list, for a form (`talxis-frontend-form.md`).

## Rules for each record

Set them in `onRecordLoaded`, as in the example; it runs again for new and saved records. The functions run whenever a value is read, so keep them short and never call `setValue` in them.

| `record.expressions.` | The function returns |
|---|---|
| `setValueExpression(name, fn)` | The value; `undefined` keeps the row's own |
| `setFormattedValueExpression(name, fn)` | The text to show |
| `setValidationExpression(name, fn)` | `{ error: boolean, errorMessage: string }`. Without an error the built-in checks still run |
| `setRequiredLevelExpression(name, fn)` | `'required'`, `'recommended'` or `'none'` |
| `setDisabledExpression(name, fn)` | `true` for read-only |
| `setCurrencySymbolExpression(name, fn)` | `'€'` |

A computed value is in `toRawData()` but is **not a changed field**: `toChanges` does not send it. Send it yourself when the server should store it.

**Checked by themselves**: required, `MaxLength`, `MinValue` and `MaxValue` as above, the shape of e-mail addresses and URLs, numbers that cannot be read, and text that is no date. `12/29/26`, with its two-digit year, is not caught and stays text: refuse it with a validation expression, where `typeof record.getValue(name) === 'string'`. The texts, such as *"Value is required."* and *"Invalid number format."*, are English or Czech (`talxis-frontend-localization.md`); a validation expression gives your own. An invalid value stays in the cell with its message, and the record is not sent until it is fixed.

## One currency symbol for a column or a list

A money column shows the symbol of the user's culture: `$` for `en-US`, `Kč` for `cs-CZ`. It does not convert amounts. To set another symbol:

| For | Do |
|---|---|
| A column | `record.expressions.setCurrencySymbolExpression('amount', () => '€')` in `onRecordLoaded` |
| Every money column of a list, its group totals included | `getRecordCurrencySymbol()` in the provider, below |
| Each record its own | `_transactioncurrencyid_value` in the row, and `provider.setCurrencies([{ transactioncurrencyid, currencyname, currencysymbol }])` before the load |

```ts
class EuroProvider extends MemoryDataProvider {
  public getRecordCurrencySymbol() { return '€' }
}
```

Pass a full culture to `App`: with `'cs'` instead of `'cs-CZ'` amounts show `US$`.

## React to what happens

`const remove = provider.addEventListener(event, listener)`. In a component, `useDataProviderEvents([…])` returns the provider of the `DatasetControl` around it and draws again on each event; the list is read once. `useDataProvider()` only returns it. `useEventEmitter(provider, event, callback)` listens to any provider.

| Event | Listener |
|---|---|
| `onBeforeFirstDataLoaded`, `onFirstDataLoaded` | `()`, once |
| `onBeforeNewDataLoaded`, `onNewDataLoaded` | `()`, every load |
| `onLoading` | `(isLoading)` |
| `onError` | `(errorMessage, details?)` |
| `onRecordLoaded` | `(record)`, before the rows are drawn |
| `onRecordColumnValueChanged` | `(record, columnName, newValue)` |
| `onRecordsSelected` | `(selectedRecordIds)` |
| `onBeforeRecordSaved`, `onAfterRecordSaved` | `(record)`; `(result)`, also when refused |
| `onAfterSaved` | `(results)`, after `provider.save()` only |
| `onAfterRecordsDeleted` | `(results)` |
| `onDestroyed` | `()` |

`provider.setInterceptor(name, (parameters, defaultAction) => …)` wraps a step without a subclass: `onOpenDatasetItem`, `onGetAvailableColumns`, `columns`. One function per name. Records inside groups skip it, so do not save with it.

## The provider's members

| Member | Notes |
|---|---|
| `refresh()`, `getPaging().loadExactPage(n)`, `.loadNextPage()`, `.loadPreviousPage()` | Load. `refresh` goes to page 1. Every load but the first clears the selection |
| `setSorting([{ name, sortDirection }])` (`0` ascending, `1` descending), `setFiltering(…)`, `setSearchQuery(text)`, `setColumns(…)`, `getPaging().setPageSize(n)` | **Only store**: call `await provider.refresh()` after them |
| `getRecords()`, `getRecordsMap()[id]` | The current page |
| `getColumns()`, `getColumnsMap()[name]`, `getMetadata()`, `getFormatting()` | |
| `getPaging()` | `pageNumber`, `pageSize`, `totalResultCount`, `hasNextPage`, `hasPreviousPage` |
| `isDirty()`, `getDirtyRecordIds()`, `clearChanges()`, `isValid()`, `save(records?)` | Unsaved edits |
| `deleteRecords(ids)`, `newRecord(…)` | `talxis-frontend-data.md` |
| `getSelectedRecordIds()`, `setSelectedRecordIds(ids)` | |
| `isLoading()`, `isError()`, `getErrorMessage()` | |
| `destroy()` | A `DatasetControl` calls it. For a provider you share set `destroyProviderOnUnmount={false}` on it and call it yourself |

**To offer more columns in *Edit columns***:

```ts
provider.hooks.availableColumns.add((columns: IColumn[], options?: { entityName?: string }) => {
  if (!options?.entityName) columns.push({ name: 'seats', displayName: 'Seats', dataType: DataTypes.WholeNone })
})
```

**To total a column over all pages** in your own UI, with the current filter and search. It counts saved values:

```ts
provider.aggregation.addAggregation({ columnName: 'quantity', alias: 'quantity_sum', aggregationFunction: 'sum' })
const totals = new TotalRow(provider)
await totals.refresh()
const text = totals.getTotalRowRecord()?.getFormattedValue('quantity_sum')
totals.destroy()
```

**To read groups**: with `grouping: { isGrouped: true }` on `owner` and `aggregation: { aggregationFunction: 'sum' }` on `value`, `await provider.refresh()` returns one record per group with `owner_group`, `owner_count` and `value_sum`; `provider.createGroupedRecordDataProvider(group)` holds the records of one.

## Formatting

Every value goes through the library's formatting: no `Intl`, `toLocaleString`, `toFixed`, `dayjs().format` or hand-written `$` for display. (`dayjs(date).format('YYYY-MM-DD')` to **store** a day is fine.) The culture is `App`'s: `<App userSettings={{ lcid: 1029, formatInfoCultureName: 'cs-CZ' }}>`. `lcid` is the language of month names and durations, `formatInfoCultureName` the patterns, separators and currency symbol.

| Where | Use |
|---|---|
| A record's value | `record.getFormattedValue('amount')`, the text the grid shows |
| Your own number or date in a component | `const { formatting } = usePcfContext()` |
| A provider, hook or module | `provider.getFormatting()` |
| A script or test | `createFormatting({ formatInfoCultureName: 'cs-CZ', locale: 'cs-CZ' })` from `@talxis/frontend/data` |

A provider follows the culture of `App` by itself. Pass it `formatting: usePcfContext().formatting` only when it is made before `App` renders, when the culture changes while the page is open, or under a `PcfContextProvider` with another culture.

| `formatting.` | en-US | cs-CZ |
|---|---|---|
| `formatCurrency(12480.5, 2)`; with a third argument `'€'` | `$12,480.50`; `€12,480.50` | `12 480,50 Kč`; `12 480,50 €` |
| `formatDecimal(1234.567, 2)`, `formatInteger(1234567)` | `1,234.57`, `1,234,567` | `1 234,57`, `1 234 567` |
| `formatPercent(0.425, 1)`, **a fraction** | `42.5%` | `42,5 %` |
| `formatDuration(150)`, minutes | `2.5 hours` | `2,5 hodiny` |
| `formatDateShort(date)`; `(date, true)` | `3/15/2026`; `3/15/2026 2:30 PM` | `15. 3. 2026`; `15. 3. 2026 14:30` |
| `formatDateLong(date)` | `Sunday, March 15, 2026` | `neděle 15. března 2026` |
| `formatDateLongAbbreviated(date)` | `Sun, Mar 15, 2026` | `ne 15. 3. 2026` |
| `formatDateYearMonth(date)` | `March 2026` | `březen 2026` |

- The date functions take a `Date`. For a date as the server wrote it: `fromServerDate('2026-01-10T05:00:00Z', DateTimeBehavior.UserLocal)`; back with `toServerDate(date, { behavior, dateOnly })`. These and `getValueType` come from `@talxis/frontend/data`.
- `formatting.format(value, getValueType(column))` writes a value for a column's data type, precision and options.
- A time alone is the one thing it lacks (`formatTime` writes the date too): `date.toLocaleTimeString(formatting.formatInfoCultureName, { timeStyle: 'short' })`.
- `formatting.numberFormattingInfo.currencySymbol` and `formatting.dateFormattingInfo.firstDayOfWeek` hold the culture's own settings.

**Read what the user typed** with `formatting.parser`, never `parseFloat` or `new Date(text)`. Each call returns `{ success: true, value }` or `{ success: false }`:

| Call | en-US |
|---|---|
| `parseNumber('$1,234.50', { dataType: 'Currency' })` | `1234.5` |
| `parseDate('3/15/2026', { includeTime: false })` | A `Date` |
| `parseDuration('2 hours')` | `120` |
| `parseOptionSet('Open', column.metadata.OptionSet)` | `1` |
| `parse(text, getValueType(column))` | A value of the column; `null` for empty text |

The field controls do this already (`talxis-frontend-fields.md`).
