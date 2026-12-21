# Client libraries: the data layer

`@talxis/client-libraries` is the data layer under every control, installed with the package and imported through `@talxis/base-controls/data`. It holds:

| Part | What it is | Reference |
|---|---|---|
| Data providers | `IDataProvider`: a set of records with columns, metadata, sorting, filtering, paging, search, selection, saving and events. `MemoryDataProvider` (in memory), `FetchXmlDataProvider` (Dataverse), `DataProvider` (subclass it for your API) | `data-providers.md` |
| Records | `IRecord`: `getValue`, `setValue`, `getFormattedValue`, `isDirty`, `save`, per-record `expressions` (`setValueExpression`, `setFormattedValueExpression`, `setRequiredLevelExpression`, `setDisabledExpression`, `setValidationExpression`, `setCurrencySymbolExpression`) | `data-providers.md` |
| Columns | `IColumn` with a `dataType` from `DataTypes` and `metadata` (option sets, precision, min/max) | `data-providers.md` |
| Formatting and parsing | `IFormatting`: every value written and read in the user's culture | below |
| Helpers | `EventEmitter`, `Operators`, `Type`, `Sanitizer`, `createFormatting`, `getValueType`, … | below |

`@talxis/base-controls` is the UI layer: its controls draw a provider and its records and never own data. A change to
what the data is, how it loads or saves, or how a value is written goes into the provider, the record, the column or
the formatting, not into a control.

Every value the user reads or types goes through the data layer's formatting: the controls use it, and so must code of
yours. Never write your own formatting: no `Intl.NumberFormat`, `toLocaleString`, `toFixed` for display, date-fns/dayjs
`format`, hard-coded `$`, `,` or `M/D/YYYY`. The context's formatting follows the app's culture
(`App`'s `userSettings`) and the PCF host's user settings; yours would not.

## Where it comes from

| Where you are | Get it with |
|---|---|
| A React component inside `App` (anything inside the app) | `const { formatting } = usePcfContext()` from `@talxis/base-controls` |
| A record's own value, the way the grid and form show it | `record.getFormattedValue('amount')` |
| A data provider (in `onLoad`, a hook, a module) | `provider.getFormatting()` |
| Outside React and providers (a script, a test) | `createFormatting({ formatInfoCultureName: 'cs-CZ', locale: 'cs-CZ' })` from `@talxis/base-controls/data`; `createPcfFormatting({ lcid: 1029, formatInfoCultureName: 'cs-CZ' })` (en-US when left out) or `createPcfContext({ userSettings })` for a whole context, from `@talxis/base-controls` |

`usePcfContext()` throws outside `App` (or a `PcfContextProvider`). Pass `usePcfContext().formatting` as `formatting` to a
`MemoryDataProvider` or `FetchXmlDataProvider` so its records format in the same culture as the rest of the app
(without it a provider uses `window.Xrm`'s user settings, or en-US).

To change the culture of the whole app: `<App userSettings={{ lcid: 1029, formatInfoCultureName: 'cs-CZ' }}>`.
`lcid` sets the language of words (month names, durations), `formatInfoCultureName` the patterns, separators and
currency symbol. Every control and every `usePcfContext().formatting` follows at once.

## `IFormatting`

| Member | Signature | en-US | cs-CZ |
|---|---|---|---|
| `formatCurrency` | `(value: number, precision?: number, symbol?: string) => string` | `formatCurrency(12480.5, 2)` → `$12,480.50`; with `'€'` → `€12,480.50` | `12 480,50 Kč`; `12 480,50 €` |
| `formatDecimal` | `(value: number, precision?: number) => string` | `formatDecimal(1234.567, 2)` → `1,234.57` | `1 234,57` |
| `formatInteger` | `(value: number) => string` | `1,234,567` | `1 234 567` |
| `formatPercent` | `(value: number, precision?: number) => string` | **a fraction**: `formatPercent(0.425, 1)` → `42.5%` | `42,5 %` |
| `formatDuration` | `(minutes: number, hoursPerDay?: number) => string` | `formatDuration(150)` → `2.5 hours`; `formatDuration(600, 8)` → `1.25 days` | `2,5 hodiny` |
| `formatDateShort` | `(value: Date, includeTime?: boolean) => string` | `3/15/2026`; with `true` → `3/15/2026 2:30 PM` | `15. 3. 2026`; `15. 3. 2026 14:30` |
| `formatDateLong` | `(value: Date) => string` | `Sunday, March 15, 2026` | `neděle 15. března 2026` |
| `formatDateLongAbbreviated` | `(value: Date) => string` | `Sun, Mar 15, 2026` | `ne 15. 3. 2026` |
| `formatDateYearMonth` | `(value: Date) => string` | `March 2026` | `březen 2026` |
| `formatLanguage` | `(lcid: number) => string` | `formatLanguage(1029)` → `Czech (Czechia)` | `čeština (Česko)` |
| `getWeekOfYear` | `(value: Date) => number` | `12` | `12` |
| `formatTime` | `(value: Date, behavior: DateTimeFieldBehavior) => string` | writes the date too: `formatTime(date, 1)` → `3/15/2026 2:30 PM` | `15. 3. 2026 14:30` |
| `format` | `(value, type: IValueType) => string \| null` | a value of any type: see below | |
| `parser` | `IParser` | text the user typed back into values: see below | |
| `locale`, `formatInfoCultureName` | `string` | `'en-US'` | `'cs-CZ'` |
| `numberFormattingInfo` | `INumberFormattingInfo` | `currencySymbol`, `numberDecimalSeparator`, `numberGroupSeparator`, `currencyDecimalDigits`, `percentSymbol`, … | |
| `dateFormattingInfo` | `IDateFormattingInfo` | `shortDatePattern` (dayjs tokens, `M/D/YYYY`), `firstDayOfWeek`, `monthNames`, `abbreviatedDayNames`, `amDesignator`, … | |

`format(value, type)` picks the writer from `type.dataType` (an `IValueType`); `null` or `undefined` gives `null`. For
a column, `getValueType(column, currencySymbol?)` builds the type from its `dataType` and metadata (precision, options):
`formatting.format(value, getValueType(column))`.

| `type` | `value` | Result |
|---|---|---|
| `{ dataType: 'Currency', precision?, currencySymbol? }` | `990` (`currencySymbol: '€'` for a record in another currency) | `$990.00` / `€990.00` |
| `{ dataType: 'Decimal', precision? }`, `{ dataType: 'Whole.None' }` | `1234.5`, `1234` | `1,234.5`, `1,234` |
| `{ dataType: 'DateAndTime.DateAndTime' }` / `'DateAndTime.DateOnly'` | a `Date` (a string is returned unchanged) | `3/15/2026 2:30 PM` / `3/15/2026` |
| `{ dataType: 'OptionSet' \| 'MultiSelectPicklist', options }` | `2`, `[1, 2]`; `options` are the column's `metadata.OptionSet` | `Won`, `A; B` |
| `{ dataType: 'TwoOptions', options }` | `true`, with options of `Value` 1 and 0 | `Yes`; `null` without the options |
| `{ dataType: 'Whole.Duration', hoursPerDay? }` | minutes, `90` | `1.5 hours` |
| `{ dataType: 'Lookup.Simple' }` | `[{ id: { guid }, name, etn }]` | `Contoso` |

## Parsing

`formatting.parser` reads what the user typed, in their culture, and returns
`{ success: true, value } | { success: false }`. Never `parseFloat` or `new Date(text)` user input.

| Call | Example (en-US) |
|---|---|
| `parser.parse(text, type: IValueType)` | `parse('12.5', { dataType: 'Decimal' })` → `12.5`; empty text → `null` |
| `parser.parseNumber(text, { dataType: 'Decimal' \| 'Currency' \| 'Whole.None', currencySymbol? })` | `'$1,234.50'` → `1234.5`; cs-CZ `'1 234,50 Kč'` → `1234.5` |
| `parser.parseDate(text, { includeTime? })` | `'3/15/2026'` → a `Date`; cs-CZ `'15.03.2026'`; ISO also reads |
| `parser.parseDuration(text, { hoursPerDay?, labels? })` → minutes | `'2 hours'` → `120`; `'1.5 h'` fails unless `labels: { hour: ['h'] }` |
| `parser.parseOptionSet(text, options)`, `parseTwoOptions`, `parseMultiSelectOptionSet` | `'Won'` → `2` with the column's `metadata.OptionSet`; `'Yes'` → `true`; `'A; B'` → `[1, 2]` |
| `parser.parseLookup(text, references)` | the one reference whose `name` is the text, as `[reference]` |

Between what the user sees and what Dataverse stores: `fromServerDate('2023-10-15T07:30:00Z', behavior)` → a `Date`,
`toServerDate(date, { behavior, dateOnly })` → a string, `getDateTimeBehavior(metadata)`; `DateTimeBehavior` is
`UserLocal` (`1`), `DateOnly` (`2`), `TimeZoneIndependent` (`3`). All from `@talxis/base-controls/data`.

## Recipes

**To show an amount, a date or a percentage in your own UI** (a card, a summary, a chart label, a tooltip):
```tsx
import { Field, usePcfContext } from '@talxis/base-controls'

const Summary = (props: { total: number; due: Date; done: number }) => {
    const { formatting } = usePcfContext()
    return (
        <>
            <Field.Value label='Pipeline'>{formatting.formatCurrency(props.total, 2)}</Field.Value>
            <Field.Value label='Due'>{formatting.formatDateShort(props.due)}</Field.Value>
            <Field.Progress percent={props.done * 100} text={formatting.formatPercent(props.done, 0)} />
        </>
    )
}
```

**To show a record's value as the grid shows it:** `record.getFormattedValue('amount')`. In a grid cell, a ribbon
command label or a map popup, prefer this to formatting `record.getValue()` yourself.

**To total a column:** sum `Number(record.getValue('amount'))` over `provider.getRecords()`, then
`formatting.formatCurrency(sum, 2)`. For totals in the grid itself use the grid's aggregation (`grid.md`).

**To read a number or date from a plain input of yours:** `const result = formatting.parser.parseNumber(text, { dataType: 'Decimal' })`,
then `result.success ? result.value : showError(text)`. A field control (`Decimal`, `DateTime`, `Duration`)
does this already: prefer it to an input of your own.

**A Dataverse-style currency per record:** `currencySymbol` on `format`, `formatCurrency(value, precision, symbol)`,
or on a provider `record.expressions.setCurrencySymbolExpression('amount', () => '€')` (`data-providers.md`).

## Other exports you will use

| Export | For |
|---|---|
| `MemoryDataProvider`, `DataProvider`, `FetchXmlDataProvider`, `IDataProvider`, `IRecord`, `IColumn`, `IRawRecord` | data (`data-providers.md`) |
| `DataTypes` | column data types: `SingleLineText`, `SingleLineEmail`, `SingleLinePhone`, `SingleLineUrl`, `Multiple`, `WholeNone`, `Decimal`, `Currency`, `DateAndTimeDateOnly`, `DateAndTimeDateAndTime`, `OptionSet`, `MultiSelectOptionSet`, `TwoOptions`, `LookupSimple`, `WholeDuration`, `WholeLanguage`, … |
| `Operators`, `Type` | filter conditions: `Operators.Equal.Value`, `Type.And.Value` |
| `EventEmitter`, `IEventEmitter` | events of a runtime or module of your own (`extension-model.md`) |
| `getLocaleFromLanguageId(1029)` | `'cs-CZ'` |
| `createFormatting({ formatInfoCultureName, locale })`, `getValueType(column, currencySymbol?)` | a formatting of your own; a column's `IValueType` for `format` and `parser.parse` |
| `Sanitizer.Guid.removeGuidBrackets(id)`, `Sanitizer.Guid.isGuid(text)` | Dataverse ids |

Use only what this file and `data-providers.md` show.

## Pitfalls

- **`formatPercent(42.5)` writes `4,250%`.** It takes a fraction: `formatPercent(value / 100)`.
- **`format` on a date string returns the string.** Hand it a `Date`; a record's own value formats with `record.getFormattedValue`.
- **`format(value, column)` does not type-check.** `format` takes an `IValueType`, not an `IColumn`: `format(value, getValueType(column))`.
- **Numbers in the wrong culture after switching language.** The culture is `App`'s `userSettings`; a provider built without `formatting: usePcfContext().formatting` keeps its own.
- **A hand-written `$` or `Kč`.** The symbol is `formatting.numberFormattingInfo.currencySymbol`, or pass `symbol` to `formatCurrency`.
- **`formatTime` writes the date too.** For a time alone: `dayjs(date).format(formatting.dateFormattingInfo.shortTimePattern)` (`2:30 PM`, cs-CZ `14:30`); the patterns are dayjs tokens.
