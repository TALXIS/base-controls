# Upgrade forms from 1.x

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers what became of `Form`, `XrmForm`, form strategies and `PcfXrmFormAdapter` of `@talxis/base-controls` 1.x.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

Read this when 1.x code renders `Form.Root` or `XrmForm`, or has a class that extends `MemoryStrategy` or implements `IFormStrategy`. Packages, imports and changed record values come first, in `talxis-frontend-upgrade.md`. The form as it is: `talxis-frontend-form.md`; with a FormXml: `talxis-frontend-formxml.md`.

## A form with its own save

The strategy goes. `onLoad` returns a record, and the record carries the save. Parts and layout (`Tabs`, `Tab`, `Column`, `Section`, `Field`, `Cell`, `Control`, `Ribbon`, `Notifications`) stay as they are.

```tsx 1.x
class InspectionStrategy extends MemoryStrategy {
    constructor() { super({ onGetData: () => INSPECTION, onGetColumns: () => COLUMNS, onGetMetadata: () => METADATA }) }

    async onSave(params: IOnSaveParams): Promise<IRecordSaveOperationResult> {
        const response = await sendToService(params.recordId, params.updatedData)
        return response.ok
            ? super.onSave(params)
            : { success: false, recordId: params.recordId, fields: [], errors: [{ message: response.reason! }] }
    }
}

const strategy = React.useMemo(() => new InspectionStrategy(), [])
<Form.Root strategy={strategy} labels={{ save: 'Send' }} onError={(error, message) => console.error(message, error)}>…</Form.Root>
```

```tsx
import * as React from 'react'
import ReactDOM from 'react-dom'
import { App, createMemoryRecord, Form, type IFormApi, LabelsProvider } from '@talxis/frontend'
import { DataTypes, type IColumn, type IRawRecord, type IRecord, type IRecordSaveOperationResult } from '@talxis/frontend/data'

const COLUMNS: IColumn[] = [
    { name: 'title', displayName: 'Title', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 1 } },
    { name: 'inspectedon', displayName: 'Date', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: 2 } },
    { name: 'result', displayName: 'Result', dataType: DataTypes.OptionSet, metadata: { OptionSet: [
        { Value: 1, Label: 'Passed', Color: '#107c10' },
        { Value: 3, Label: 'Failed', Color: '#a4262c' },
    ] } },
    { name: 'fine', displayName: 'Fine', dataType: DataTypes.Currency },
]
const LABELS = { 'form.save': 'Send' }
let inspection: IRawRecord = { inspectionid: 'i1', title: 'Warehouse 7', inspectedon: '2026-11-18', result: 3, fine: 1250.5 }

//stands in for your service
const sendToService = async (id: string, changes: IRawRecord): Promise<{ ok: boolean; reason?: string }> =>
    changes.title === 'Test' ? { ok: false, reason: `${id}: give it a real title.` } : { ok: true }

/** What 1.x passed as `updatedData`: only the changed fields. */
const getUpdatedData = (record: IRecord): IRawRecord => {
    const raw = record.toRawData()
    const names = record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)
    //the id of a single lookup is under its Web API key
    return Object.fromEntries(names.map(name => [name, name in raw ? raw[name] : raw[`_${name}_value`]]))
}

const saveInspection = async (record: IRecord): Promise<IRecordSaveOperationResult> => {
    const updatedData = getUpdatedData(record)
    const recordId = record.getRecordId()
    const response = await sendToService(recordId, updatedData)
    if (!response.ok) {
        return { success: false, recordId, fields: [], errors: [{ message: response.reason ?? 'Not saved.' }] }
    }
    inspection = { ...inspection, ...updatedData }
    return { success: true, recordId, fields: Object.keys(updatedData) }
}

const loadInspection = async () => ({
    record: createMemoryRecord({
        columns: COLUMNS, data: inspection, save: saveInspection,
        metadata: { PrimaryIdAttribute: 'inspectionid', PrimaryNameAttribute: 'title' },
    }),
})

const InspectionForm = () => {
    const formApi = React.useRef<IFormApi>()

    const onFieldValueChanged = (name: string, value: unknown) => {
        if (name === 'result' && Number(value) === 1) {
            formApi.current?.getField('fine').setValue(null)
        }
    }

    return <LabelsProvider labels={LABELS}>
        <Form.Root
            onLoad={loadInspection}
            onFormReady={api => { formApi.current = api }}
            onFieldValueChanged={onFieldValueChanged}
            onError={(message, error) => console.error(message, error)}>
            <Form.Notifications />
            <Form.Ribbon />
            <Form.Section label='Inspection' layout={{ lg: 2, sm: 1 }}>
                {COLUMNS.map(column => <Form.Field key={column.name} name={column.name}>
                    <Form.Cell><Form.Control /></Form.Cell>
                </Form.Field>)}
            </Form.Section>
        </Form.Root>
    </LabelsProvider>
}

ReactDOM.render(<App><InspectionForm /></App>, document.getElementById('root'))
```

| 1.x strategy | 2.x |
|---|---|
| `onLoad()` returning `{ columns, data, metadata }` | `onLoad` of `Form.Root` returning `{ record }`; build it with `createMemoryRecord({ columns, data, metadata, save })`, or take one from a provider: `provider.getRecordsMap()[id]` |
| `onSave({ updatedData, recordId })` | `save(record)` of `createMemoryRecord`; `getUpdatedData` above gives the old argument. A provider's record saves through the provider |
| Returning `{ success: false, errors }` | The same: the messages show in `Form.Notifications`, the edits stay |
| Throwing in `onSave` | The message shows in `Form.Notifications`, and `onError` is called |
| `super.onSave(params)`, which wrote the values into the object from `onGetData` | Nothing writes into `data`. Write them yourself, as `inspection = …` above, or a reload brings the old values back |
| A new `strategy` object, which loaded the form again | A new `key`, or `api.reload()` |

- Build the record inside `onLoad`, so that a reload reads the data again. Build it outside to keep unsaved changes when the form is unmounted; the form never destroys a record.
- When `onLoad` throws, the form stays on its skeleton and calls `onError`; 1.x left an unhandled rejection.

## Drive the form from code

```tsx 1.x
api.refresh()
await form.save({ blocker: async () => !(await confirmSave()) })
```

```tsx
const SaveQuestion = () => {
    const form = useForm()
    const { navigation } = usePcfContext()

    React.useEffect(() => form.addSaveBlocker(async request => {
        const { confirmed } = await navigation.openConfirmDialog({ text: 'Send the inspection?' })
        request.isBlocked = !confirmed
    }), [form])

    return null
}
```

- `api.refresh()` and `form.refresh()` are `reload()`.
- A blocker is added once, and asked on every save, whoever starts it: the ribbon, `form.save()`, or auto save.
- `form.save()` rejects when a blocker or the save throws. Catch it around your own button.
- `useForm().events` only subscribes: `addEventListener` returns the function that stops. `onRefreshRequested` is `onReloadRequested`, `onDestroy` is `onDestroyed`.
- Type it `ReturnType<typeof useForm>`. The exported `IForm` belongs to another form.

## A form from a FormXml

`XrmForm` is `Form.Xrm.Root`. The strategy's `onGetFormXml()` becomes the second value `onLoad` returns.

```tsx 1.x
class LeadStrategy extends MemoryStrategy implements IXrmFormStrategy { onGetFormXml() { return FORM_XML } }
<XrmForm strategy={strategy} onFormReady={({ formContext }) => registerHandlers(formContext)} />
```

```tsx
const LeadForm = (props: { formXml: string; loadLead: () => Promise<IRecord> }) => <Form.Xrm.Root
    onLoad={async () => ({ record: await props.loadLead(), formXml: props.formXml })}
    onFormReady={({ formContext, api }) => {
        formContext.getAttribute('name').addOnChange(() => api.getField('description').setValue(null))
    }} />
```

`formContext` has the same members. `onFormReady` runs again after each reload, with a new `formContext`: register the handlers there.

## A FormXml PCF

```tsx 1.x
this._adapter.updateView(context, ({ strategy, strategyVersion, labels, theme, onFormReady }) => ReactDOM.render(
    <PcfContextProvider context={context}><ThemeProvider theme={theme} applyTo='none'>
        <XrmForm key={strategyVersion} strategy={strategy} labels={labels} onFormReady={params => onFormReady(params.formContext)} />
    </ThemeProvider></PcfContextProvider>, this._container), () => ReactDOM.render(<Skeleton />, this._container))
```

```tsx
const renderForm = (props: IPcfXrmFormEntryRenderProps<IPcfXrmFormEntryInputs>) => ReactDOM.render(<PcfApp context={props.context}>
    <LabelsProvider labels={props.labels}>
        <Form.Xrm.Root key={props.loadVersion} onLoad={props.onLoad} onFormReady={({ formContext }) => props.onFormReady(formContext)} />
    </LabelsProvider>
</PcfApp>, props.container)

const renderSkeleton = (container: HTMLDivElement) => ReactDOM.render(<Form.Ui.Skeleton />, container)

const entry = new PcfXrmFormEntry<IPcfXrmFormEntryInputs>()

const updateView = (context: ComponentFramework.Context<IPcfXrmFormEntryInputs>) => entry.updateView(context, renderForm, renderSkeleton)
```

The whole PCF class: `talxis-frontend-formxml.md`.

`init(context, container)` and `destroy()` are as before. The manifest inputs (`ClientApiWebResourceName`, `ClientApiConfigFunctionName`, `ClientApiFormContextFunctionName`, `Height`) and the script's `setConfig(IFormConfig)` are unchanged. The script's `onSave` still gets lookup ids by column name and date-only values as `'2026-04-06'`; a date read from `formContext` is a `Date`. The PCF's old resx keys (`save`, `saving`, …) are still read, through `props.labels`.

## Slots

Slots are called `onRender…` and get plain props instead of Fluent's.

| 1.x | 2.x |
|---|---|
| `control.onRenderControl(props: IControlProps)` | `control.onRenderControl({ field, id?, disabled })`; the default is `<Form.Control.Renderer {...props} />` (1.x `ControlComponents.onRenderControl(props)`) |
| `ribbon.onRenderCommandBar(props)` | `ribbon.onRender({ className, saveState, saveText, unsavedChangesText?, onSave })`; the default is `Form.Ui.Ribbon.CommandBar` |
| `notifications.onRenderNotifications(props)` | `notifications.onRender({ messages })` |
| `tabs.onRenderTabs({ children, expandedTab, onTabChange })` | `tabs.onRender({ tabs, selectedTabId, children, onSelect })`; `children` is only the open tab's content |
| `Pivot` with `onRenderPivot` | `Form.Ui.Tabs.Pivot` with `onRenderHeaders` |

```tsx
const LeadFormWithSlots = (props: Pick<IXrmFormProps, 'onLoad'>) => <Form.Xrm.Root onLoad={props.onLoad} components={{
    control: {
        onRenderControl: props => props.id === 'customPhone' ? <PhoneControl disabled={props.disabled} /> : <Form.Control.Renderer {...props} />,
    },
    //no ribbon
    ribbon: { onRender: () => null },
    tabs: { onRender: props => <ScrollingTabs {...props} /> },
}} />

const ScrollingTabs = (props: React.ComponentProps<typeof Form.Ui.Tabs.Pivot>) => <Form.Ui.Tabs.Pivot {...props} components={{
    onRenderHeaders: headers => <Pivot
        headersOnly overflowBehavior='none' className={headers.className} selectedKey={headers.selectedTabId}
        onLinkClick={item => item?.props.itemKey && headers.onSelect(item.props.itemKey)}>
        {headers.tabs.map(tab => <PivotItem key={tab.id} itemKey={tab.id} headerText={tab.label} />)}
    </Pivot>,
}} />
```

In a form built from parts the same slots are the `components` of `Form.Control`, `Form.Ribbon`, `Form.Notifications` and `Form.Tabs`.

## Names

`Form`, `IFormApi`, `IApiField`, `IFormProps`, `IFormConfig`, `IValidation`, `ISaveResponse`, `useForm`, `useField`, `useFieldName`, `useValidationSummary`, `IXrmFormProps`, `IXrmFormComponents`, `IXrmFormContext` and the other `IXrm…Context` types keep their names.

| 1.x | 2.x |
|---|---|
| `MemoryStrategy`, `XrmMemoryStrategy`, `IMemoryStrategyParams` | `createMemoryRecord`, `IMemoryRecordParameters` |
| `IFormStrategy`, `IXrmFormStrategy`, `IOnSaveParams`, `XrmClientApiStrategyFactory` | none |
| `IOnLoadResult` | `IFormLoadResult` |
| `XrmForm` | `Form.Xrm.Root` |
| `PcfXrmFormAdapter`, `IPcfXrmFormAdapterInputs`, `IPcfXrmFormAdapterRenderProps` | `PcfXrmFormEntry`, `IPcfXrmFormEntryInputs`, `IPcfXrmFormEntryRenderProps`; `strategy`, `strategyVersion` are `onLoad`, `loadVersion` |
| `IFormEventHandlers`, `IFormAfterSaveParams`, `IOnXrmFormReadyParams` | `IFormEventProps`, `IFormAfterSaveParameters`, `IOnXrmFormReadyParameters` |
| `FormUi`, `Column`, `Section`, `Tab`, `Tabs`, `Pivot`, `Skeleton`, `TabComponents` | `Form.Ui`, and `Form.Ui.Column`, `.Section`, `.Tab`, `.Tabs`, `.Tabs.Pivot`, `.Skeleton`; `Form.Skeleton` is `Form.Ui.Skeleton` |
| `IColumnProps`, `ISectionProps`, `ITabProps`, `ISkeletonProps`, `ITabsComponentProps`, `IFormTabsProps` | `React.ComponentProps<typeof Form.Ui.Section>` and so on |
| `IFormLabels`, `FORM_LABELS` | `FORM_LABELS`, with the keys `form.save`, `form.saving`, `form.saved`, `form.unsavedChanges`. `groupedNotificationsSummary` is `notificationMessageBar.groupedNotificationsSummary` |

The contexts and their hooks (`useTabContext`, `useSectionContext`, `useXrmFormComponents`, …) were internal and are gone.

## What changes without a type error

| Change | Do |
|---|---|
| `onError(error, message)` is `onError(message, details?)`. The old handler compiles | Swap the parameters |
| Dates from `getValue()`, `onFieldValueChanged` and `formContext.getAttribute(name).getValue()` are `Date`, not text | Drop string code, in web resource scripts too. The other values: `talxis-frontend-upgrade.md`, "What the typecheck does not see" |
| `api.getData()` has a single lookup's id under `_owner_value`, not `owner`, and a date-only column without `Behavior: 2` in UTC | Read `_owner_value`; add `Behavior: 2` |
| Saved values are not in the `data` object | Write them in `save` |
| `requiredLevel={null}` or `validation={null}` on `Form.Field` takes the form's own rule off; 1.x ignored `null` | Pass `undefined` to change nothing |
| A required level or a validation set on `Form.Field` or by `formContext` is not on the record's field: `useField(name).getRequiredLevel()` does not show it | `useForm().getFieldRequiredLevel(name)`, `getFieldValidation(name)` |
| In a FormXml form the handlers of `addOnSave` run on every save. 1.x ran them only for `formContext.data.save()` and `entity.save()` | Check that they may run for the ribbon's Save |
| The blocker of `form.save({ blocker })` returned `true` to stop the save | `request.isBlocked = true` |
