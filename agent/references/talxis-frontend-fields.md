# Field controls

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers the field controls: which one each data type gets, one input alone on a page, and controls of your own in a form.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

The library's inputs for one value: text, number, money, date, duration, choice, lookup. Read this to put one on a page without a record, or to change what a form draws for a field. A whole record goes in a form (`talxis-frontend-form.md`); a cell of a grid has its own hooks (`talxis-frontend-grid-customize.md`).

## Put inputs on a page without a record

```tsx
import React from 'react'
import ReactDOM from 'react-dom'
import { App, DateTime, Decimal, Duration, Form, OptionSet, TextField, TwoOptions, usePcfContext } from '@talxis/frontend'

const LEVELS = [{ Value: 1, Label: 'Beginner', Color: '#107c10' }, { Value: 2, Label: 'Advanced', Color: '#a4262c' }]
const YES_NO: [ComponentFramework.PropertyHelper.OptionMetadata, ComponentFramework.PropertyHelper.OptionMetadata] = [{ Value: 0, Label: 'No', Color: '' }, { Value: 1, Label: 'Yes', Color: '' }]
const MAX_PRICE = 5000

const WorkshopFields = () => {
  const context = usePcfContext()
  const [title, setTitle] = React.useState<string | null>('Latte art')
  const [price, setPrice] = React.useState<number | null>(1200)
  const [day, setDay] = React.useState<Date | null>(null)
  const [minutes, setMinutes] = React.useState<number | null>(90)
  const [level, setLevel] = React.useState<number | null>(1)
  const [isOnline, setIsOnline] = React.useState(false)
  const isTooExpensive = typeof price === 'number' && price > MAX_PRICE

  return <Form.Ui.Section label='New workshop' layout={{ lg: 2, sm: 1 }}>
    <Form.Ui.Cell label='Title' requiredLevel={2}>
      <TextField context={context} parameters={{ value: { raw: title } }} onNotifyOutputChanged={outputs => setTitle(outputs.value ?? null)} />
    </Form.Ui.Cell>
    <Form.Ui.Cell label='Price'>
      <Decimal
        context={context}
        parameters={{
          value: {
            raw: price,
            type: 'Currency',
            //money is drawn from this text; keep it empty with the value
            formatted: typeof price === 'number' ? context.formatting.formatCurrency(price) : undefined,
            error: isTooExpensive,
            errorMessage: isTooExpensive ? `At most ${context.formatting.formatCurrency(MAX_PRICE)}.` : undefined,
          },
          ShowErrorMessage: { raw: true },
        }}
        onNotifyOutputChanged={outputs => setPrice(outputs.value ?? null)}
      />
    </Form.Ui.Cell>
    <Form.Ui.Cell label='Day'>
      <DateTime context={context} parameters={{ value: { raw: day, attributes: { Behavior: 2, Format: 'DateAndTime.DateOnly' } } }} onNotifyOutputChanged={outputs => setDay(outputs.value ?? null)} />
    </Form.Ui.Cell>
    <Form.Ui.Cell label='Length'>
      <Duration context={context} parameters={{ value: { raw: minutes } }} onNotifyOutputChanged={outputs => setMinutes(outputs.value ?? null)} />
    </Form.Ui.Cell>
    <Form.Ui.Cell label='Level'>
      <OptionSet context={context} parameters={{ value: { raw: level, attributes: { Options: LEVELS } }, EnableOptionSetColors: { raw: true }, EnableDeleteButton: { raw: true } }} onNotifyOutputChanged={outputs => setLevel(outputs.value ?? null)} />
    </Form.Ui.Cell>
    <Form.Ui.Cell label='Online'>
      <TwoOptions context={context} parameters={{ value: { raw: isOnline, attributes: { Options: YES_NO } } }} onNotifyOutputChanged={outputs => setIsOnline(!!outputs.value)} />
    </Form.Ui.Cell>
  </Form.Ui.Section>
}

ReactDOM.render(<App><WorkshopFields /></App>, document.getElementById('root'))
```

- A field control does not keep its value: store what `onNotifyOutputChanged` reports and hand it back as `raw`. An emptied field reports `undefined`; `raw` wants `null`.
- `Form.Ui.Section` and `Form.Ui.Cell` give labels, the mark and the grid without a record (their props: `talxis-frontend-form.md`, "Lay out the form"). A field control alone has no label and fills the width of its parent.
- `TextField`, `Decimal`, `DateTime` and `Duration` report when the user leaves them or picks from their list; the others on every choice.
- **Text that cannot be read is reported as that text**, though the type says `number` or `Date`. Before you count with a value check `typeof value === 'number'`, or `isDate(value)` from `@talxis/frontend/data`.
- These are the library's controls, not Fluent's of the same name. Import Fluent's under another name when a file needs both.

## Which control a data type gets

| Data type | Control | `value.raw` | `outputs.value` |
|---|---|---|---|
| `SingleLine.*`, `Multiple` and everything not listed | `TextField` | `string \| null` | `string` |
| `Currency`, `Decimal`, `Whole.None` | `Decimal` | `number \| null` | `number` |
| `DateAndTime.DateOnly`, `DateAndTime.DateAndTime` | `DateTime` | `Date \| null` | `Date` |
| `Whole.Duration` | `Duration` | minutes | minutes |
| `OptionSet` | `OptionSet` | `number \| null` | `number` |
| `MultiSelectPicklist` | `MultiSelectOptionSet` | `number[] \| null` | `number[]` |
| `TwoOptions` | `TwoOptions` | `boolean` | `boolean` |
| `Lookup.Simple`, `.Customer`, `.Owner`, `.Regarding` | `Lookup` | `LookupValue[]` | `LookupValue[]` |

Every control takes `{ context, parameters, onNotifyOutputChanged?, onOverrideComponentProps? }`. `context` is `usePcfContext()`. `parameters.value` also takes `error` and `errorMessage`; the message and the red outline show only with `ShowErrorMessage: { raw: true }`, and never on `TwoOptions`.

What each needs beside `raw`:

| Control | `parameters.value` | Other parameters (each `{ raw }`) |
|---|---|---|
| `TextField` | `type`: `'SingleLine.TextArea'` or `'Multiple'` for several lines; `'SingleLine.Email'`, `'SingleLine.Phone'`, `'SingleLine.URL'` add a button that opens it | `Placeholder`, `EnableTypeSuffix` (`false` drops the button) |
| `Decimal` | `type: 'Whole.None' \| 'Decimal' \| 'Currency'` (required), `attributes: { Precision }`, `formatted` for money | `EnableSpinButton`. The up and down keys step by the last decimal place. |
| `DateTime` | `attributes: { Behavior, Format }` (required). `Format: 'DateAndTime.DateAndTime'` adds the time. | `RestrictedDates` (`'["2026-12-24"]'`), `RestrictedDaysOfWeek` (`'[0,6]'`, Sunday is 0): JSON texts, and with either the user cannot type |
| `Duration` | – | `HoursPerDay` (8 makes *1 day* 480 minutes), `DurationOptions` (`'[15,30,60]'`, a JSON text of minutes) |
| `OptionSet`, `MultiSelectOptionSet` | `attributes: { Options: [{ Value, Label, Color }] }` (required) | `EnableOptionSetColors` |
| `TwoOptions` | `attributes: { Options }` (required): the labels for `Value` 0 and 1 | `EnableOptionSetColors` draws a list in place of the switch |
| `Lookup` | `attributes: { Targets }`, `getAllViews` (both required); see below | `MultipleEnabled`, `EnableNavigation`, `IsInlineNewEnabled` |

All take `AutoFocus`. All but `TwoOptions` and `Lookup` also take `EnableDeleteButton` and `EnableCopyButton`.

**Read-only:** through the context. `ForceDisable` does nothing.

```tsx
const ReadOnlyPrice = (props: { price: number }) => {
  const context = usePcfContext()
  const readOnly = { ...context, mode: { ...context.mode, isControlDisabled: true } }
  return <Decimal context={readOnly} parameters={{ value: { raw: props.price, type: 'Currency', formatted: context.formatting.formatCurrency(props.price) } }} />
}
```

To show a value and never edit it, use `Field.Value` (`talxis-frontend-own-control.md`, "Building blocks").

**A limit:** keep the value the user typed and report the error, as `Price` does above. Do not cut it to the limit: the field writes its text again only when `raw` changes, so what the user typed would stay on screen.

**Anything else** of the Fluent component inside goes through `onOverrideComponentProps`, which gets its props and returns them changed (`TwoOptions` ignores it):

```tsx
const FutureDay = (props: { day: Date | null; onChange: (day: Date | null) => void }) => {
  const context = usePcfContext()
  return <DateTime
    context={context}
    parameters={{ value: { raw: props.day, attributes: { Behavior: 2, Format: 'DateAndTime.DateOnly' } } }}
    onNotifyOutputChanged={outputs => props.onChange(outputs.value ?? null)}
    //a typed date is not held to minDate
    onOverrideComponentProps={datePickerProps => ({ ...datePickerProps, minDate: new Date(), allowTextInput: false })}
  />
}
```

## Tell a form which options, precision or format to use

In a form (`Form.Control`) and in a grid the control follows the column, so set its data type and `metadata`, not parameters:

| You want | On the column |
|---|---|
| Options | `metadata: { OptionSet: [{ Value, Label, Color }] }`, for `OptionSet`, `MultiSelectOptionSet` and the two labels of `TwoOptions` |
| Decimal places | `metadata: { Precision: 2 }` |
| A date with time | `dataType: DataTypes.DateAndTimeDateAndTime` |
| A date without time | `dataType: DataTypes.DateAndTimeDateOnly`, `metadata: { Behavior: DateTimeBehavior.DateOnly }` |
| Tables of a lookup | `metadata: { Targets: ['contact'] }` |

`Form.Control` hands the control only the value and this metadata. So in a form an option set **has no way to be emptied** once chosen, shows no colours, a duration counts a day as 24 hours, and a lookup searches Dataverse. To change that, draw the control yourself.

## Use your own control in a form

`Form.Control` keeps the label, the lock and the error under the field; its slot `onRenderControl` draws what is inside. Read and write the value through `useField()`. This one can be emptied and shows colours:

```tsx
import { Form, OptionSet, useField, usePcfContext } from '@talxis/frontend'

export const ClearableOptionSet = (props: { disabled: boolean }) => {
  const context = usePcfContext()
  const field = useField()!
  //an option set's value is a string on the record, a number in the control
  const value = field.getValue()
  return <OptionSet
    context={{ ...context, mode: { ...context.mode, isControlDisabled: props.disabled } }}
    parameters={{
      value: { raw: value === null ? null : Number(value), attributes: { Options: field.getColumn().metadata?.OptionSet ?? [] } },
      EnableOptionSetColors: { raw: true },
      EnableDeleteButton: { raw: true },
    }}
    onNotifyOutputChanged={outputs => field.setValue(outputs.value ?? null)}
  />
}

const CLEARABLE = { onRenderControl: (props: { disabled: boolean }) => <ClearableOptionSet disabled={props.disabled} /> }

export const IndustryField = () => <Form.Field name='industrycode'>
  <Form.Cell><Form.Control components={CLEARABLE} /></Form.Cell>
</Form.Field>
```

Any component works the same way: call `field.setValue(value)` when the user changes it.

```tsx
import { Rating } from '@fluentui/react'
import { useField } from '@talxis/frontend'

export const RatingControl = (props: { disabled: boolean }) => {
  const field = useField()!
  return <Rating max={5} allowZeroStars rating={field.getValue() ?? 0} disabled={props.disabled} onChange={(_, rating) => field.setValue(rating || null)} />
}
```

`field.getValue()` gives: a `Date` for dates, `'1'` or `'0'` for yes/no (`'0'` is truthy: compare with `=== '1'`), a string for an option set, `'1,2'` for several, `[{ id: { guid }, etn, name }]` for a lookup. `setValue` takes these and the control's own shapes.

There is no way to add a new control name for a data type. A control used on many forms is a component you name in the slot.

## A lookup that searches your own API

Without `onSearch` a `Lookup` searches Dataverse through the default lookup view of the table, which works only in a model-driven app. Give it `onSearch` elsewhere. It returns `{ id, name, entityType }[]`.

```tsx
import { Form, Lookup, useField, usePcfContext } from '@talxis/frontend'

const CONTACTS = [{ id: 'c1', name: 'Alex Novak' }, { id: 'c2', name: 'Robin Meyer' }]

//stands for your API
const searchContacts = async (query: string) => CONTACTS.filter(contact => contact.name.toLowerCase().includes(query.toLowerCase()))

const ContactLookup = (props: { disabled: boolean }) => {
  const context = usePcfContext()
  const field = useField()!
  const references: ComponentFramework.EntityReference[] = field.getValue() ?? []
  return <Lookup
    context={{ ...context, mode: { ...context.mode, isControlDisabled: props.disabled } }}
    parameters={{
      value: {
        raw: references.map(reference => ({ id: reference.id.guid, name: reference.name, entityType: reference.etn ?? 'contact' })),
        attributes: { Targets: ['contact'] },
        getAllViews: async () => [],
      },
      //both open a Dataverse form
      EnableNavigation: { raw: false },
      IsInlineNewEnabled: { raw: false },
    }}
    onSearch={async (_, query) => (await searchContacts(query)).map(contact => ({ ...contact, entityType: 'contact' }))}
    onNotifyOutputChanged={outputs => field.setValue(outputs.value?.length ? outputs.value : null)}
  />
}

const CONTACT_LOOKUP = { onRenderControl: (props: { disabled: boolean }) => <ContactLookup disabled={props.disabled} /> }

export const ContactField = () => <Form.Field name='primarycontact'>
  <Form.Cell><Form.Control components={CONTACT_LOOKUP} /></Form.Cell>
</Form.Field>
```

**Outside a model-driven app every `Lookup` also needs its tables' names from `Xrm`, or it throws *Utility.getEntityMetadata is not implemented* and takes the page with it.** Set that once, in the entry file, before the first render:

```tsx
import { installXrm } from '@talxis/frontend'

const TABLE_NAMES: { [name: string]: string } = { contact: 'Contact' }

Object.assign(installXrm().Utility, {
  getEntityMetadata: async (name: string) => ({ LogicalName: name, DisplayName: TABLE_NAMES[name] }),
})
```

- Several `Targets` add links that narrow the search to one table; `onSearch(tables, query)` gets the chosen one or all of them.
- For more than one value set `MultipleEnabled: { raw: true }`.
- *New record* in Dataverse: `getOnCreateFormParameters(tableName)` returns the values the form opens with.
- A record holds a lookup under three keys, and a save writes them the same way: `talxis-frontend-records.md`.

## Draw the control for any column

`NestedControlRenderer` picks the control by name and is what `Form.Control` draws. Use it when the data type is known only at run time, such as an editor for any filter value:

```tsx
import { BaseControls, NestedControlRenderer, usePcfContext } from '@talxis/frontend'
import type { IColumn } from '@talxis/frontend/data'

export const ValueEditor = (props: { column: IColumn; value: any; onChange: (value: any) => void }) => {
  const context = usePcfContext()
  const { column } = props
  return <NestedControlRenderer
    context={context}
    parameters={{
      ControlName: BaseControls.GetControlNameForDataType(column.dataType),
      Bindings: {
        value: { type: column.dataType, value: props.value, isStatic: false, metadata: { onOverrideMetadata: () => column.metadata } },
        EnableDeleteButton: { type: 'TwoOptions', value: true, isStatic: true },
      },
    }}
    onNotifyOutputChanged={outputs => props.onChange(outputs.value)}
  />
}
```

- `value` has the control's `raw` shape from the table above. Money needs `formattedValue` too.
- `ControlStates: { isControlDisabled: true }` makes it read-only.
- Any other `ControlName` loads a PCF registered in the environment, which works only inside a model-driven app. `LoadingType: 'shimmer' | 'spinner' | 'none'` is what shows meanwhile.

## Pitfalls

- **Money starts empty** without `value.formatted`. And `formatCurrency(null)` is *$0.00*, which then becomes the value: pass `undefined` for no value.
- **An edited amount changes when its field unmounts**: the `Currency` field reports what it shows once more, so 1234.567 becomes 1234.57 and an amount in euros the text `'€1,234.57'`. Take the value on save, not after the field is gone, and ignore a value that is not a number.
- **A message under a multi-line text is cut off** in `Form.Section`. Show it beside the field.
- **A duration typed by hand** is reported when the focus leaves the whole field, also past its arrow button.
- **`Precision` rounds what is shown, not the value.** Typing 2.456 with two places shows 2.46 and reports 2.456.
- **A new-record menu of a lookup with several targets** has a heading that is not translated. Turn `IsInlineNewEnabled` off or give one target.
