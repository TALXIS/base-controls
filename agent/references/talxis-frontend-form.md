# Form

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers `Form`: editing one record, its layout, validation and saving.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

`Form` edits one record: it draws each field with the control for its data type, tracks unsaved changes, validates and saves. For what each field control does, or one input without a record, read `talxis-frontend-fields.md`; for a form described by a Dataverse FormXml, `talxis-frontend-formxml.md`; for editing rows in a list, `talxis-frontend-grid.md`.

## Edit a new or an existing record

The API here answers `{ success, data, error }` and does not throw when it refuses.

```tsx
import React from 'react'
import ReactDOM from 'react-dom'
import { App, createMemoryRecord, ErrorState, Form } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IRecord } from '@talxis/frontend/data'

interface IAccount { accountid?: string; name: string | null; industrycode: number | null; creditlimit: number | null; customersince: string | null; isactive: boolean }
interface IApiResult { success: boolean; data?: IAccount; error?: string }

const rows: IAccount[] = [{ accountid: 'a1', name: 'Contoso Ltd.', industrycode: 1, creditlimit: 40000, customersince: '2024-04-06', isactive: true }]

//stands for your API
const accountApi = {
  get: async (id: string): Promise<IApiResult> => {
    const data = rows.find(row => row.accountid === id)
    return data ? { success: true, data } : { success: false, error: 'The account was not found.' }
  },
  save: async (account: IAccount): Promise<IApiResult> => {
    if ((account.creditlimit ?? 0) > 50000) {
      return { success: false, error: 'A credit limit over 50,000 needs an approval.' }
    }
    const data = { ...account, accountid: account.accountid ?? `a${rows.length + 1}` }
    const index = rows.findIndex(row => row.accountid === data.accountid)
    rows.splice(index < 0 ? rows.length : index, 1, data)
    return { success: true, data }
  },
}

const COLUMNS: IColumn[] = [
  { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2, MaxLength: 100 } },
  { name: 'industrycode', displayName: 'Industry', dataType: DataTypes.OptionSet, metadata: { OptionSet: [{ Value: 1, Label: 'Retail', Color: '#4f6bed' }, { Value: 2, Label: 'Transport', Color: '#038387' }] } },
  { name: 'creditlimit', displayName: 'Credit limit', dataType: DataTypes.Currency },
  { name: 'customersince', displayName: 'Customer since', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
  { name: 'isactive', displayName: 'Active', dataType: DataTypes.TwoOptions, metadata: { OptionSet: [{ Value: 1, Label: 'Yes', Color: '' }, { Value: 0, Label: 'No', Color: '' }] } },
]

const NEW_ACCOUNT: IAccount = { name: null, industrycode: null, creditlimit: null, customersince: null, isactive: true }

const loadAccount = async (accountId?: string): Promise<IRecord> => {
  const loaded: IApiResult = accountId ? await accountApi.get(accountId) : { success: true, data: NEW_ACCOUNT }
  if (!loaded.success) {
    throw new Error(loaded.error)
  }
  let savedId = accountId
  return createMemoryRecord({
    columns: COLUMNS,
    //the record needs an id, also before the server gives one
    data: { ...loaded.data, accountid: accountId ?? crypto.randomUUID() },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
    save: async record => {
      const result = await accountApi.save({ ...record.toRawData() as IAccount, accountid: savedId })
      savedId = result.data?.accountid ?? savedId
      return {
        recordId: record.getRecordId(),
        success: result.success,
        fields: [],
        errors: result.success ? undefined : [{ message: result.error ?? 'The account was not saved.' }],
      }
    },
  })
}

interface IAccountFormProps {
  /** Left out for a new account. */
  accountId?: string
  onDirtyStateChanged?: (isDirty: boolean) => void
  /** Drawn at the top of the form, such as its ribbon. */
  children?: React.ReactNode
}

export const AccountForm = (props: IAccountFormProps) => {
  const [loadError, setLoadError] = React.useState<string>()
  const onLoad = async () => {
    try {
      return { record: await loadAccount(props.accountId) }
    }
    catch (error) {
      setLoadError((error as Error).message)
      throw error
    }
  }
  if (loadError) {
    return <ErrorState.Root title={loadError} onRetry={() => setLoadError(undefined)} />
  }
  return <Form.Root key={props.accountId} onLoad={onLoad} onDirtyStateChanged={props.onDirtyStateChanged}>
    {props.children}
    <Form.Notifications />
    <Form.Section label='Account' layout={{ lg: 2, sm: 1 }}>
      <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
      <Form.Field name='industrycode'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
      <Form.Field name='creditlimit'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
      <Form.Field name='customersince'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
      <Form.Field name='isactive'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
    </Form.Section>
  </Form.Root>
}

ReactDOM.render(<App><AccountForm accountId='a1'><Form.Ribbon /></AccountForm></App>, document.getElementById('root'))
```

- `Form.Ribbon` is the **Save** button with *Saving...*, *Saved!* and *Unsaved changes*. `Form.Notifications` is where a refused save says why: without it the user sees nothing.
- `onLoad` runs at mount and on `reload()` only. When it throws, the form stays on its skeleton for good, so catch the error as above. Another record needs another `key`.
- Keep `DateTimeBehavior.DateOnly` on a date without a time. Without it the date is saved as a moment in UTC, which is the day before for a user east of London.
- Give a yes/no column of a new record `false` or `true`. An empty one looks like *No* but holds `null`.
- Column types, their metadata and the shape of each value: `talxis-frontend-records.md`.
- A record of any provider works as well: `onLoad={async () => ({ record: provider.getRecordsMap()[id] })}` edits the list's own record and saves through that provider (`talxis-frontend-data.md`, "Saving").

## What happens on Save

1. Every column of the record is checked, also those not on the form. An error stops the save before your `save` is called: it shows in `Form.Notifications` and under its field.
2. Your `save(record)` runs. What it answers decides the rest:

| `save` | What the user sees | Values typed | Events |
|---|---|---|---|
| returns `success: true` | *Saved!* | kept, no longer unsaved | `onAfterSave({ success: true })` |
| returns `success: false, errors: [{ message, fieldName? }]` | the messages in `Form.Notifications`; with `fieldName`, the field's name before the message, not under the field | kept, still unsaved | `onAfterSave({ success: false })` |
| returns `success: false` without `errors` | nothing: always give `errors` | kept, still unsaved | `onAfterSave({ success: false })` |
| throws | the error's message in `Form.Notifications` | kept, still unsaved | `onError(message)`; no `onAfterSave` |

- Never pass your API's own `{ success, data, error }` on as the result: a result with an `error` key is treated as a thrown error. Map it to `errors`, as above.
- `record.toRawData()` gives every column in the shape the data came in, plus the id. Only what the user changed: `record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)`.
- Values the server works out are not read back. To show them, call `reload()` or close the form.
- **Save** also calls `save` when nothing changed.

## Put the form in a panel

The library's `Panel` (Fluent's props, the app's theme) gives the form its height: the body scrolls, the footer stays. This uses `AccountForm` from above.

```tsx
import React from 'react'
import { DefaultButton, PanelType, PrimaryButton, Stack } from '@fluentui/react'
import { Panel, useForm, usePcfContext } from '@talxis/frontend'

type SaveForm = () => Promise<boolean>

//the footer is outside the form, so a component inside hands it the save
const SaveHandle = (props: { saveRef: React.MutableRefObject<SaveForm | undefined> }) => {
  const form = useForm()
  React.useEffect(() => {
    props.saveRef.current = async () => {
      let isSaved = false
      const stop = form.events.addEventListener('onAfterSave', ({ success }) => { isSaved = success })
      try {
        await form.save()
      }
      catch {
        //Form.Notifications shows it
      }
      stop()
      return isSaved
    }
  }, [form])
  return null
}

export const AccountPanel = (props: { accountId?: string; onClose: () => void; onSaved: () => void }) => {
  const { navigation } = usePcfContext()
  const saveRef = React.useRef<SaveForm>()
  const isDirty = React.useRef(false)
  const [isSaving, setIsSaving] = React.useState(false)

  const save = async () => {
    setIsSaving(true)
    const isSaved = await saveRef.current?.()
    setIsSaving(false)
    if (isSaved) {
      props.onSaved()
    }
  }
  const close = async (event?: { preventDefault: () => void }) => {
    //Fluent's panel closes itself otherwise
    event?.preventDefault()
    //a field writes typed text when it loses focus, and Escape comes before that
    ;(document.activeElement as HTMLElement | null)?.blur()
    if (isDirty.current) {
      const { confirmed } = await navigation.openConfirmDialog({ text: 'Close without saving?' })
      if (!confirmed) {
        return
      }
    }
    props.onClose()
  }

  return <Panel
    isOpen
    type={PanelType.medium}
    headerText={props.accountId ? 'Account' : 'New account'}
    closeButtonAriaLabel='Close'
    onDismiss={close}
    isFooterAtBottom
    onRenderFooterContent={() => <Stack horizontal tokens={{ childrenGap: 8 }}>
      <PrimaryButton text='Save' disabled={isSaving} onClick={save} />
      <DefaultButton text='Cancel' onClick={() => close()} />
    </Stack>}
  >
    <AccountForm accountId={props.accountId} onDirtyStateChanged={(value: boolean) => { isDirty.current = value }}>
      <SaveHandle saveRef={saveRef} />
    </AccountForm>
  </Panel>
}
```

Load the list again after a save. A component inside `DatasetControl.Root` reaches the list's provider:

```tsx
const NewAccountButton = () => {
  const provider = useDataProvider()
  const [isOpen, setIsOpen] = React.useState(false)
  const onSaved = async () => {
    setIsOpen(false)
    await provider.refresh()
  }
  return <>
    <PrimaryButton text='New account' onClick={() => setIsOpen(true)} />
    {isOpen && <AccountPanel onClose={() => setIsOpen(false)} onSaved={onSaved} />}
  </>
}
```

`refresh()` asks a server's provider again. Rows held in memory need the new row first: `talxis-frontend-data.md`, "Show a new record in the list".

To open a row of the list in such a panel, and what changes when the form edits the list's own record: `talxis-frontend-dataset-control.md`, "Open a record in a side panel". Outside Power Apps the question above is the browser's own box until you replace it: `talxis-frontend-app.md`, "Dialogs in the app's theme".

The form does not ask by itself when the user leaves the page; do it in your router with the same `isDirty`.

## Lay out the form

Nest the parts in this order and leave out those you do not need: `Form.Root` > `Form.Tabs` > `Form.Tab` > `Form.Column` > `Form.Section` > `Form.Field` > `Form.Cell` > `Form.Control`. Sections may sit directly in `Form.Root`.

```tsx
const AccountTabs = () => {
  const [tab, setTab] = React.useState('general')
  return <Form.Tabs expandedTab={tab} onTabChange={setTab}>
    <Form.Tab id='general' label='General' layout={{ lg: 2, md: 1 }}>
      <Form.Column>
        <Form.Section label='Account' layout={{ lg: 1 }}>
          <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
          <Form.Field name='industrycode'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        </Form.Section>
      </Form.Column>
      <Form.Column>
        <Form.Section label='Terms' layout={{ lg: 1 }}>
          <Form.Field name='creditlimit'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        </Form.Section>
      </Form.Column>
    </Form.Tab>
    <Form.Tab id='notes' label='Notes' layout={{ lg: 1 }}>
      <Form.Column>
        <Form.Section label='Notes' showLabel={false} layout={{ lg: 1 }} cellLabelPosition='Top'>
          <Form.Field name='description'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        </Form.Section>
      </Form.Column>
    </Form.Tab>
  </Form.Tabs>
}
```

**Always give `layout`.** It is the number of columns of a tab, or of cells in a section's row. The width counted is that of the tab or section itself, not of the window:

| Key | Own width | Left out |
|---|---|---|
| `lg` | over 996 px | as many as there are children: all of them in one row |
| `md` | 769–996 px | `lg`, at most 3 |
| `sm` | 481–768 px | `lg`, at most 2 |
| `xs` | up to 480 px | 1 |

In a medium panel (about 600 px) `{ lg: 2 }` still gives two narrow columns; `{ lg: 2, sm: 1 }` gives one.

| Part | Props |
|---|---|
| `Form.Tabs` | `expandedTab`, `onTabChange(tabId)`: both required. Its children must be `Form.Tab` elements. Only the open tab is drawn. |
| `Form.Tab` | `id` (required), `label` (else the id), `layout`, `style`, `onColumnsPerRowChanged(count)` |
| `Form.Column` | `id`, `colspan`, `style` |
| `Form.Section` | `id`, `label`, `layout`, `showLabel` and `showBar` (`false` hides the header), `visible`, `labelWidth` (115 px), `cellLabelPosition: 'Left' \| 'Top'` (`Left`; a section narrower than `cellLabelCollapseBreakpoint`, 371 px, puts labels on top by itself) |
| `Form.Cell` | `id`, `label` (else the column's `displayName`; `''` hides it), `colspan`, `rowspan`, `requiredLevel` (only the mark). A cell outside a `Form.Field` holds anything: `<Form.Cell label='Last contact'><Text>2 November</Text></Form.Cell>` |

The form grows with its content and has no scrollbar: give its parent `overflow: 'auto'`.

## Validate

**Required.** Put `metadata.RequiredLevel: 2` on a column that is always required. For one required only on this form or only sometimes, leave it out of the metadata and set `<Form.Field name='…' requiredLevel={2}>`: `0` none, `1` and `2` required (red `*`), `3` recommended (`+`, never stops a save). `requiredLevel={0}` does not free a column whose metadata requires it: the save is still refused.

**Checked by itself:** `MaxLength` of single-line text, `MinValue`/`MaxValue` of whole numbers and decimals (not money, not duration), e-mail and web address format, and text that is not a number, date or duration.

**Your own rules** go on the record, so they are checked with every value:

```tsx
const addAccountRules = (record: IRecord) => {
  record.expressions.setValidationExpression('telephone1', () => {
    const phone: string | null = record.getValue('telephone1')
    return { error: !!phone && !phone.startsWith('+'), errorMessage: 'Start with the country code, such as +420.' }
  })
  record.expressions.setValidationExpression('creditlimit', () => ({
    error: Number(record.getValue('creditlimit')) > 50000, errorMessage: 'At most 50,000.',
  }))
}

const withRules = (record: IRecord): IRecord => {
  addAccountRules(record)
  //a save drops the rules and raises this event
  record.getDataProvider().addEventListener('onRecordLoaded', addAccountRules)
  return record
}
```

Call it in `onLoad`: `{ record: withRules(await loadAccount(id)) }`. `Form.Field` also takes `validation={{ error, errorMessage }}` (`null` takes it off) for a result you get from outside, such as a check on the server. Do not compute it from the field's own value: the message under the field is then one change late.

**When errors show:** under a field only after the first try to save, then they follow the typing. The list in `Form.Notifications` is made on each save and stays until the next one.

## Recipes

**To edit a record with its lines (an order)**: the form's record saves both, and the lines never save themselves. They stay in a provider of their own that a grid in the form edits:

```tsx
const openOrder = (stored: IRawRecord & { lines: IRawRecord[] }) => {
  const { lines: rows, ...data } = stored
  const lines = new MemoryDataProvider({ dataSource: rows.map(row => ({ ...row })), columns: LINE_COLUMNS, metadata: { PrimaryIdAttribute: 'lineid', PrimaryNameAttribute: 'product', LogicalName: 'orderline' } })
  const record = createMemoryRecord({
    columns: ORDER_COLUMNS, data, metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'number' },
    save: async order => {
      const recordId = order.getRecordId()
      if (!lines.getRecords().every(line => line.isValid())) {
        return { recordId, success: false, fields: [], errors: [{ message: 'Correct the lines first.' }] }
      }
      await saveOrder({ ...order.toRawData(), lines: lines.getRecords().map(line => line.toRawData()) })
      return { recordId, success: true, fields: [] }
    },
  })
  return { record, lines }
}

//the sum is a field of the order, so a changed line makes the form dirty
const OrderTotal = ({ lines }: { lines: IDataProvider }) => {
  const total = useField('total')
  useEventEmitter<IDataProviderEventListeners>(lines, ['onRecordColumnValueChanged', 'onAfterRecordsDeleted'], () => {
    total?.setValue(lines.getRecords().reduce((sum, line) => sum + (line.getValue('price') ?? 0), 0))
  })
  return <Text>Total {total?.getFormattedValue()}</Text>
}

const OrderLines = ({ lines }: { lines: IDataProvider }) => <DatasetControl.Root onLoad={async () => ({ provider: lines })}>
  <DatasetControl.Body><Grid.ClientSide modules={LINE_MODULES} /></DatasetControl.Body>
  <DatasetControl.Footer><OrderTotal lines={lines} /></DatasetControl.Footer>
</DatasetControl.Root>

const OrderForm = ({ stored }: { stored: IRawRecord & { lines: IRawRecord[] } }) => {
  const [{ record, lines }] = useState(() => openOrder(stored))
  return <Form.Root onLoad={async () => ({ record })}>
    <Form.Ribbon />
    <Form.Notifications />
    <Form.Section label='Lines' layout={{ lg: 1 }}><OrderLines lines={lines} /></Form.Section>
  </Form.Root>
}
```

`LINE_MODULES` is `[createEditingModule()]`, kept outside the component. A `DatasetControl.Ribbon` over the lines needs `enableSave={false} enableDiscard={false} enableRefresh={false}`.

**To make a field read-only**: `<Form.Control disabled />`; a lock shows by its label. The form does not read `IsValidForUpdate` or the record's disabled expression. For a whole form, pass the same flag to every control.

**To show a field only when another has a value**: `useField(name)` draws your component again when that field changes. Keep the `Form.Field` and drop what is inside it: a `requiredLevel` stays in force after its `Form.Field` is gone.

```tsx
const ReasonField = () => {
  //an option set's value is a string
  const isOther = Number(useField('industrycode')?.getValue()) === 3
  return <Form.Field name='reason' requiredLevel={isOther ? 2 : 0}>
    {isOther && <Form.Cell requiredLevel={2}><Form.Control /></Form.Cell>}
  </Form.Field>
}
```

It takes a place in the section's row even while empty; put it last or in a section of its own. The hidden value is still saved: clear it in `onFieldValueChanged` if it must go. `visible={false}` hides a whole section, whose fields are still checked.

**To show a value worked out from others**, not stored:

```tsx
import { Text } from '@fluentui/react'
import { Form, useField, usePcfContext } from '@talxis/frontend'

const TotalCell = () => {
  const { formatting } = usePcfContext()
  const price = Number(useField('price')?.getValue()) || 0
  const quantity = Number(useField('quantity')?.getValue()) || 0
  return <Form.Cell label='Total'><Text>{formatting.formatCurrency(price * quantity)}</Text></Form.Cell>
}
```

**To store a value worked out from others**, set it when they change:

```tsx
const OrderForm = () => {
  const api = React.useRef<IFormApi>()
  const onFieldValueChanged = (name: string) => {
    const getNumber = (column: string) => Number(api.current?.getField(column).getValue()) || 0
    if (name === 'price' || name === 'quantity') {
      api.current?.getField('total').setValue(getNumber('price') * getNumber('quantity'))
    }
  }
  return <Form.Root onLoad={loadOrder} onFormReady={value => { api.current = value }} onFieldValueChanged={onFieldValueChanged}>
    {/* sections */}
  </Form.Root>
}
```

A `setValueExpression` on the record does not draw the field again when the others change; use one of these two.

**To save as the user goes**: `<Form.Root enableAutoSave>`. It saves after each change that reaches the record (text when the user leaves the field). Failures show in `Form.Notifications` as usual.

**To ask before every save, or stop it**: a blocker runs once all fields are valid.

```tsx
const ConfirmSave = () => {
  const form = useForm()
  const { navigation } = usePcfContext()
  React.useEffect(() => form.addSaveBlocker(async request => {
    const { confirmed } = await navigation.openConfirmDialog({ text: 'Save the account?' })
    request.isBlocked = !confirmed
  }), [form])
  return null
}
```

**To add a command to the form's ribbon**: draw the default and yours beside it.

```tsx
const AccountRibbon = (props: React.ComponentProps<typeof Form.Ui.Ribbon.CommandBar>) => {
  const form = useForm()
  const deactivate = async () => {
    form.getField('isactive').setValue(false)
    try {
      await form.save()
    }
    catch {
      //Form.Notifications shows it
    }
  }
  return <Stack horizontal verticalAlign='center'>
    <Form.Ui.Ribbon.CommandBar {...props} />
    <ActionButton text='Deactivate' iconProps={{ iconName: 'Blocked' }} onClick={deactivate} />
  </Stack>
}
const RIBBON_COMPONENTS = { onRender: (props: React.ComponentProps<typeof AccountRibbon>) => <AccountRibbon {...props} /> }
// <Form.Ribbon components={RIBBON_COMPONENTS} />
```

**To show your own message above the form's own**: `<Form.Notifications messages={[{ text: 'Key account.', level: 'INFO' }]} />`; `level` is `ERROR`, `WARNING`, `INFO` or `SUCCESS`. More than one message folds into one bar.

**To draw one field with a control of your own**, give a lookup its search, or pass a control more options: the `onRenderControl` slot (`talxis-frontend-fields.md`, "Use your own control in a form").

## API

### `Form.Root` props

| Prop | Notes |
|---|---|
| `onLoad: () => Promise<{ record }>` | Required. At mount and on `reload()`. |
| `enableAutoSave?: boolean` | Read at mount. |
| `onFormReady?(api: IFormApi)` | After each load. `api` has `getData()`, `getField(name)` (`getValue()`, `setValue(value)`) and `reload()`; no `save`: use `useForm()` inside the form. |
| `onFieldValueChanged?(name, value)` | A change by the user or by code. |
| `onDirtyStateChanged?(isDirty)` | The first unsaved change, and the last one gone. |
| `onBeforeSave?()`, `onAfterSave?({ success })` | `success` is `false` when a field failed, a blocker stopped the save or the record refused it. |
| `onValidationSummaryChanged?(summary)` | `{ fieldName?, error, errorMessage }[]`, on each save. |
| `onError?(message, details)` | `onLoad` or a save threw. |

`reload()` drops unsaved changes only when `onLoad` builds a new record. Never build the record in the component's body: it would be a new one on every render.

`createMemoryRecord({ columns, data, metadata, save? })`: without `save`, a save only keeps the values in memory. It throws *Record ID not found* when `data` has nothing under `PrimaryIdAttribute`.

### Hooks, inside the form

| Hook | Returns |
|---|---|
| `useForm()` | `save()` (rejects when the record's save or a blocker throws), `isDirty()`, `isValid()`, `getRecord()`, `getData()`, `getField(name)`, `getFields()`, `getValidationSummary()`, `addSaveBlocker(blocker)` (returns its remover), `setFieldRequiredLevel(name, level)`, `setFieldValid(name, validation)`, `reload()`, `events.addEventListener(name, listener)` (returns the remover). It does not draw your component again. Type: `ReturnType<typeof useForm>`. |
| `useField(name?)` | The field, or the one of the `Form.Field` around it: `getValue()`, `setValue()`, `getFormattedValue()`, `getColumn()`, `isDirty()`. Draws your component again when its value changes and after a save. |
| `useFieldName()`, `useValidationSummary()` | The name of the `Form.Field` around it; the errors of the last save. |

### Slots

| On | Slots |
|---|---|
| `Form.Control components` | `onRenderControl({ field, id, disabled })` (default `Form.Control.Renderer`), `onRenderError({ message })`, `onRender(div props)` around both |
| `Form.Ribbon components` | `onRender({ className, saveState: 'save' \| 'saving' \| 'saved', saveText, unsavedChangesText?, onSave })` (default `Form.Ui.Ribbon.CommandBar`). The `onSave` prop of `Form.Ribbon` replaces what the button does. |
| `Form.Notifications components` | `onRender({ messages })` (default `NotificationMessageBar.Root`) |
| `Form.Tabs components` | `onRender({ tabs, selectedTabId, onSelect, children })` (default `Form.Ui.Tabs.Pivot`): draw the tabs as steps or a side menu |

`Form.Ui` holds the same parts without a record: `Tabs`, `Tab`, `Column`, `Section`, `Cell`, `Skeleton`. Texts are the labels `form.save`, `form.saving`, `form.saved` and `form.unsavedChanges` (`talxis-frontend-localization.md`).

## Pitfalls

- **Message texts are drawn as HTML**, also `errors[].message` from your server and a column's `displayName`. Escape `<` and `&` in text that can hold what a user typed.
- **A required column that is not on the form still stops the save.** Leave such columns out of `columns`, or take the requirement out of the metadata.
- **`requiredLevel` and `validation` in a component of your own** count once it is drawn. On a tab the user never opened they do not; write those `Form.Field`s directly in the JSX of `Form.Root`, or use a rule on the record.
- **Leaving `requiredLevel` or `validation` out keeps the last value.** Pass `0` or `null` to take it off.
- **No mark without a label**: `*` and `+` are drawn beside the label only.
- **The exported types `IForm` and `IFormEvents` belong to `FormV2`**, and the exported `Field` is a read-only display part, not `Form.Field`.
