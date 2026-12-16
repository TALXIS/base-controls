# Form

- 1.x `Form` / `XrmForm` become 2.x **`Form`** (`Form.Root`, `Form.Xrm.Root`). It keeps 1.x's parts (`Tabs`, `Tab`, `Column`, `Section`, `Field`, `Cell`, `Control`, `Ribbon`, `Notifications`), hooks and `IFormApi`.
- Strategies are gone. `strategy={new MemoryStrategy(…)}` → `onLoad={async () => ({ record })}`, the record built by `createMemoryRecord({ columns, data, metadata, save? })` or taken from any provider. Saving runs through the record (`save`), not `strategy.onSave`.
- `XrmForm` is `Form.Xrm.Root`; its `onLoad` returns `{ record, formXml }` (was `strategy.onGetFormXml()`). `PcfXrmFormAdapter` is `PcfXrmFormEntry` and renders under `PcfApp` + `LabelsProvider`.
- Slots are renamed to `onRender…` and get plain render props, not Fluent props (`onRenderCommandBar` → `onRender`, `onRenderTabs` → `onRender`, `onRenderNotifications` → `onRender`). The `labels` prop is gone: use `LabelsProvider` with `form.*` keys. Plain UI moved under `Form.Ui`.

| 1.x | 2.x | Do |
|---|---|---|
| `MemoryStrategy` | `createMemoryRecord` (`@talxis/base-controls`) | see Recipe 1 |
| `XrmForm` | `Form.Xrm.Root` (`@talxis/base-controls`) | see Recipe 3 |
| `Form` | `Form` (`@talxis/base-controls`) | `strategy` → `onLoad`, see Recipe 1; `labels` removed (Recipe 7); `Form.Skeleton` → `Form.Ui.Skeleton`; new `enableAutoSave` |
| `useField` | `useField` (`@talxis/base-controls`) | same signature; dates and required level differ, see [Changed values](#changed-values) |
| `IXrmFormStrategy` | — | removed: `Form.Xrm.Root onLoad` returns `{ record, formXml }`, see Recipe 3 |
| `IFormApi` | `IFormApi` (`@talxis/base-controls`) | `refresh()` → `reload()`, see Recipe 4; `getData()` differs, see [Changed values](#changed-values) |
| `IXrmFormContext` | `IXrmFormContext` (`@talxis/base-controls`) | same signature; dates differ, see [Changed values](#changed-values) |
| `XrmMemoryStrategy` | `createMemoryRecord` + `Form.Xrm.Root onLoad` | see Recipe 3 |
| `ControlComponents` | `Form.Control.Renderer` (`@talxis/base-controls`) | `ControlComponents.onRenderControl(props)` → `<Form.Control.Renderer {...props} />`, see Recipe 5 |
| `ICellProps` | `React.ComponentProps<typeof Form.Ui.Cell>` | consumer imports of this name are the Grid's cell (see `dataset.md`); the form's has no named export |
| `IMemoryStrategyParams` | `IMemoryRecordParameters` (`@talxis/base-controls`) | `onGetColumns`/`onGetData`/`onGetMetadata` → `columns`/`data`/`metadata` values, plus `save?` |
| `IOnSaveParams` | — | removed: `createMemoryRecord({ save: async record => … })`, see Recipe 2 |
| `ITabsComponentProps` | `React.ComponentProps<typeof Form.Ui.Tabs.Pivot>` | `{ children, expandedTab, onTabChange }` → `{ tabs, selectedTabId, children, onSelect }`, see Recipe 6 |
| `Pivot` | `Form.Ui.Tabs.Pivot` (`@talxis/base-controls`) | rename; its slot `onRenderPivot` → `onRenderHeaders`, see Recipe 6 |
| `TabComponents` | `Form.Ui.Tabs.Pivot` | the default `onRenderTabs` → the default `onRender`, see Recipe 6 |
| `useForm` | `useForm` (`@talxis/base-controls`) | `refresh` → `reload`, `save({ blocker })` → `addSaveBlocker`; type it `ReturnType<typeof useForm>`, see Recipe 4 |
| `Cell` | `Form.Ui.Cell` (`@talxis/base-controls`) | consumer imports of this name are the Grid's cell (see `dataset.md`) |
| `PcfXrmFormAdapter` | `PcfXrmFormEntry` (`@talxis/base-controls`) | see Recipe 8 |
| `Skeleton` | `Form.Ui.Skeleton` (`@talxis/base-controls`) | rename |
| `CellContext` | — | removed (internal) |
| `Column` | `Form.Ui.Column` (`@talxis/base-controls`) | rename |
| `ColumnContext` | — | removed (internal) |
| `DisabledContext` | — | removed (internal) |
| `FORM_LABELS` | `FORM_LABELS` (`@talxis/base-controls`) | keys prefixed: `save` → `form.save`, `saving` → `form.saving`, `saved` → `form.saved`, `unsavedChanges` → `form.unsavedChanges`; `groupedNotificationsSummary` → `notificationMessageBar.groupedNotificationsSummary` |
| `FormUi` | `Form.Ui` (`@talxis/base-controls`) | rename |
| `IApiField` | `IApiField` (`@talxis/base-controls`) | same signature; dates differ, see [Changed values](#changed-values) |
| `IColumnProps` | `React.ComponentProps<typeof Form.Ui.Column>` | no named export |
| `IFormAfterSaveParams` | `IFormAfterSaveParameters` (`@talxis/base-controls`) | rename |
| `IFormConfig` | `IFormConfig` (`@talxis/base-controls`) | same (the `setConfig` payload of `PcfXrmFormEntry`) |
| `IFormEventHandlers` | `IFormEventProps` (`@talxis/base-controls`) | rename; `onError(error, message)` → `onError(message, details?)` |
| `IFormLabels` | — | removed: label keys `form.*` through `LabelsProvider`, see Recipe 7 |
| `IFormProps` | `IFormProps` (`@talxis/base-controls`) | `strategy` → `onLoad`; `labels` removed; `enableAutoSave` added |
| `IFormStrategy` | — | removed: `onLoad` returns `{ record }`; save through the record |
| `IFormTabsProps` | `React.ComponentProps<typeof Form.Tabs>` | `components.onRenderTabs` → `components.onRender` |
| `IFormUi` | `IFormUi` (`@talxis/base-controls`) | now `typeof Form.Ui` |
| `IOnLoadResult` | `IFormLoadResult` (`@talxis/base-controls`) | `{ columns, data, metadata }` → `{ record }` |
| `IOnXrmFormReadyParams` | `IOnXrmFormReadyParameters` (`@talxis/base-controls`) | rename |
| `IPcfXrmFormAdapterInputs` | `IPcfXrmFormEntryInputs` (`@talxis/base-controls`) | rename; same inputs |
| `IPcfXrmFormAdapterRenderProps` | `IPcfXrmFormEntryRenderProps` (`@talxis/base-controls`) | `strategy`/`strategyVersion` → `onLoad`/`loadVersion`; `labels` is a `Labels` map for `LabelsProvider` |
| `IPivotComponents` | `NonNullable<React.ComponentProps<typeof Form.Ui.Tabs.Pivot>['components']>` | `onRenderPivot` → `onRender`, `onRenderHeaders`, `onRenderContent` |
| `ISaveResponse` | `ISaveResponse` (`@talxis/base-controls`) | same |
| `ISectionContext` | — | removed (internal) |
| `ISectionProps` | `React.ComponentProps<typeof Form.Ui.Section>` | no named export |
| `ISkeletonProps` | `React.ComponentProps<typeof Form.Ui.Skeleton>` | no named export |
| `ITabContext` | — | removed (internal) |
| `ITabProps` | `React.ComponentProps<typeof Form.Ui.Tab>` | no named export |
| `ITabsComponents` | `IXrmFormComponents['tabs']` | `onRenderTabs` → `onRender` |
| `IValidation` | `IValidation` (`@talxis/base-controls`) | same |
| `IXrmAttributeContext` | `IXrmAttributeContext` (`@talxis/base-controls`) | same signature; dates differ, see [Changed values](#changed-values) |
| `IXrmControlContext` | `IXrmControlContext` (`@talxis/base-controls`) | same |
| `IXrmDataContext` | `IXrmDataContext` (`@talxis/base-controls`) | same |
| `IXrmEntityContext` | `IXrmEntityContext` (`@talxis/base-controls`) | same |
| `IXrmFormComponents` | `IXrmFormComponents` (`@talxis/base-controls`) | keys same; inner slots renamed, see Recipe 5 |
| `IXrmFormProps` | `IXrmFormProps` (`@talxis/base-controls`) | `strategy` → `onLoad`; `labels` removed; `enableAutoSave` added |
| `IXrmSectionContext` | `IXrmSectionContext` (`@talxis/base-controls`) | same |
| `IXrmTabContext` | `IXrmTabContext` (`@talxis/base-controls`) | same |
| `IXrmUiContext` | `IXrmUiContext` (`@talxis/base-controls`) | same |
| `PivotComponents` | — | removed: the default `onRenderHeaders` is `Form.Ui.Tabs.Pivot.Headers` |
| `Section` | `Form.Ui.Section` (`@talxis/base-controls`) | rename |
| `SectionContext` | — | removed (internal) |
| `Tab` | `Form.Ui.Tab` (`@talxis/base-controls`) | rename |
| `TabContext` | — | removed (internal) |
| `TabLikeChild` | `TabLikeChild` (`@talxis/base-controls`) | same |
| `Tabs` | `Form.Ui.Tabs` (`@talxis/base-controls`) | rename |
| `XrmClientApiStrategyFactory` | — | removed: `PcfXrmFormEntry` builds the record from `setConfig`; outside a PCF use `createMemoryRecord` |
| `XrmFormComponentsContext` | — | removed (internal) |
| `useColumnContext` | — | removed (internal) |
| `useDisabledContext` | — | removed (internal) |
| `useFieldName` | `useFieldName` (`@talxis/base-controls`) | same |
| `useFormCellContext` | — | removed (internal) |
| `useSectionContext` | — | removed (internal) |
| `useTabContext` | — | removed (internal) |
| `useValidationSummary` | `useValidationSummary` (`@talxis/base-controls`) | same |
| `useXrmFormComponents` | — | removed: pass `components` to `Form.Xrm.Root` |

## Changed values

The signatures are the same and the values are `any`, so TypeScript reports none of these. Search for each by hand, in web resource scripts too.

| Where | 1.x | 2.x | Do |
|---|---|---|---|
| A date from `field.getValue()`, `api.getField(name).getValue()`, `onFieldValueChanged`, `formContext.getAttribute(name).getValue()` | string: `'2026-03-05'`, `'2026-03-05T10:00:00.000Z'` | `Date`, as in Dataverse | drop string code (`split`, `slice`, `===`); compare with `getTime()` |
| A single lookup in `getData()` | id in `data.owner` | no `owner` key while it has a value (`null` when empty); id in `data._owner_value` | `data._owner_value`, or `getValue()?.[0].id.guid` from the field |
| A date-only column without `Behavior` in `getData()` | `'2026-04-06'` | UTC, maybe the day before: `'2026-04-05T22:00:00Z'` | `metadata: { Behavior: 2 }` on the column |
| A loaded date without a zone, `'2026-03-05T10:00:00'` or `'2026-03-05'` | local time | UTC | add `Z` or an offset; `metadata: { Behavior: 2 }` on a date-only column |
| A required level or validation set through the form (`Form.Field`, `setRequiredLevel`, `setIsValid`) | in `field.getRequiredLevel()` and `field.isValid()` | not on the record's field | `useForm().getFieldRequiredLevel(name)`, `getFieldValidation(name)` |

`PcfXrmFormEntry` already reads a date-only value without a zone as that day, and gives `onSave` lookup ids by column name and date-only values as `'2026-04-06'`. Its dates with a time follow the table.

## Recipe 1: a form over in-memory data (`MemoryStrategy`, `Form`)

```tsx
// 1.x
const strategy = new MemoryStrategy({ onGetColumns: () => columns, onGetData: () => getRecordData(), onGetMetadata: () => metadata })
<Form.Root strategy={strategy}>…</Form.Root>

// 2.x
import { Form, createMemoryRecord } from '@talxis/base-controls'
<Form.Root onLoad={async () => ({ record: createMemoryRecord({ columns, data: getRecordData(), metadata }) })}>
    <Form.Notifications />
    <Form.Ribbon />
    <Form.Tabs expandedTab={tab} onTabChange={setTab}>…</Form.Tabs>
</Form.Root>
```

Watch: `onLoad` runs at mount and on `reload()` only; 1.x reloaded when `strategy` changed, 2.x needs a new `key`. Build the record inside `onLoad` to re-read the data on reload, outside the component to keep unsaved changes. Without `save`, a save commits only in the record: read saved values from the record, not from the `data` object.

## Recipe 2: a strategy with its own save (`IOnSaveParams`, `IMemoryStrategyParams`)

```tsx
// 1.x
class EditorStrategy extends MemoryStrategy {
    public async onSave(params: IOnSaveParams) {
        onCommit(params.updatedData)
        return { success: true, fields: Object.keys(params.updatedData), recordId: params.recordId }
    }
}

// 2.x
const record = createMemoryRecord({
    columns, data, metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name' },
    save: async record => {
        const fields = record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)
        const rawData = record.toRawData()
        //a single lookup's id is under its Web API key
        onCommit(Object.fromEntries(fields.map(name => [name, name in rawData ? rawData[name] : rawData[`_${name}_value`]])))
        return { recordId: record.getRecordId(), success: true, fields }
    },
})
<Form.Root onLoad={async () => ({ record })}>…</Form.Root>
```

Watch: the parameter is `save`, not `onSave`. A date-only column needs `metadata: { Behavior: 2 }` to be read and saved as `2026-01-02`; without it the value is in UTC. `success: false` with `errors: [{ fieldName?, message }]` refuses the save and shows them; a throw goes to `onError`.

## Recipe 3: a FormXml form (`XrmForm`, `IXrmFormStrategy`, `XrmMemoryStrategy`, `IXrmFormContext`)

```tsx
// 1.x
class LeadStrategy extends MemoryStrategy implements IXrmFormStrategy { onGetFormXml() { return formXml } }
<XrmForm strategy={strategy} onFormReady={({ formContext, api }) => …} />

// 2.x
import { Form, createMemoryRecord } from '@talxis/base-controls'
<Form.Xrm.Root
    onLoad={async () => ({
        record: createMemoryRecord({ columns, data, metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name' } }),
        formXml,
    })}
    onFormReady={({ formContext, api }) => {
        formContext.getAttribute('name').addOnChange(() => api.getField('description').setValue(null))
    }}
/>
```

Watch: `IXrmFormContext` has the same members, but a date attribute's `getValue()` is a `Date` ([Changed values](#changed-values)). `onFormReady` runs again after every `reload()`/`data.refresh()` with a new `formContext`: register handlers there.

## Recipe 4: driving the form from code (`IFormApi`, `useForm`, `useField`)

```tsx
// 1.x
api.refresh()
form.save({ blocker: async () => !(await confirmSave()) })
<Form.Root strategy={strategy} onError={(error, message) => …}>

// 2.x
apiRef.current?.reload()
const form = useForm()
React.useEffect(() => form.addSaveBlocker(async request => {
    request.isBlocked = !(await confirmSave())
}), [form])
const save = async () => { try { await form.save() } catch { } }
<Form.Root onLoad={…} onFormReady={api => { apiRef.current = api }} onError={(message, details) => …}>
```

Watch: `onError`'s arguments are swapped (message first). `form.save()` rejects when a blocker or the record's save throws. `useForm().events` only subscribes (`addEventListener` returns the remover); `onRefreshRequested`/`onDestroy` are `onReloadRequested`/`onDestroyed`. Type it `ReturnType<typeof useForm>`; the root `IForm` type is not this form's, never use it. `useField` has the same signature, but a date's `getValue()` is a `Date` ([Changed values](#changed-values)).

## Recipe 5: replacing a control, the ribbon or the notifications (`ControlComponents`, `IXrmFormComponents`)

```tsx
// 1.x
components={{
    control: { onRenderControl: props => props.id === 'customPhone' ? <PhoneControl /> : ControlComponents.onRenderControl(props) },
    ribbon: { onRenderCommandBar: () => <></> },
}}

// 2.x
<Form.Xrm.Root onLoad={loadLead} components={{
    control: { onRenderControl: props => props.id === 'customPhone' ? <PhoneControl disabled={props.disabled} /> : <Form.Control.Renderer {...props} /> },
    ribbon: { onRender: () => null },
    notifications: { onRender: props => <ul>{props.messages.map((message, i) => <li key={i}>{message.text}</li>)}</ul> },
}} />
```

Watch: `onRenderControl` now also gets `field` (`IControlRenderProps { field, id?, disabled }`). The ribbon slot gets `{ className, saveState, saveText, unsavedChangesText?, onSave }`, not Fluent `ICommandBarProps`: to add commands, draw `<Form.Ui.Ribbon.CommandBar {...props} />` beside your own buttons. `onRenderNotifications` → `onRender({ messages })`. Same slots on `Form.Control`, `Form.Ribbon`, `Form.Notifications` `components`.

## Recipe 6: custom tabs (`TabComponents`, `Pivot`, `ITabsComponentProps`)

```tsx
// 1.x
tabs: { onRenderTabs: (tabsProps: ITabsComponentProps) => <Pivot {...tabsProps} components={{ onRenderPivot: p => <FluentPivot {...p} overflowBehavior='none' /> }} /> }

// 2.x
const NoOverflowTabs = (props: React.ComponentProps<typeof Form.Ui.Tabs.Pivot>) => <Form.Ui.Tabs.Pivot {...props} components={{
    onRenderHeaders: headers => <Pivot headersOnly overflowBehavior='none' className={headers.className} selectedKey={headers.selectedTabId}
        onLinkClick={item => item?.props.itemKey && headers.onSelect(item.props.itemKey)}>
        {headers.tabs.map(tab => <PivotItem key={tab.id} itemKey={tab.id} headerText={tab.label} />)}
    </Pivot>,
}} />
<Form.Xrm.Root onLoad={loadLead} components={{ tabs: { onRender: props => <NoOverflowTabs {...props} /> } }} />
```

Watch: the slot gets `{ tabs: { id, label }[], selectedTabId, children, onSelect }`; `children` is only the selected tab's content, not every tab element. Same on `Form.Tabs components`.

## Recipe 7: labels (`labels` prop, `IFormLabels`)

```tsx
// 1.x
<Form.Root strategy={strategy} labels={{ save: 'Store', groupedNotificationsSummary: '{{ count }} messages' }}>…</Form.Root>

// 2.x
import { Form, LabelsProvider } from '@talxis/base-controls'
<LabelsProvider labels={{ 'form.save': 'Store', 'notificationMessageBar.groupedNotificationsSummary': '{{ count }} messages' }}>
    <Form.Root onLoad={async () => ({ record })}>…</Form.Root>
</LabelsProvider>
```

Watch: the same applies to `XrmForm`'s `labels`. App-wide wording goes in `App`'s `labels` (`localization.md`).

## Recipe 8: the FormXml PCF (`PcfXrmFormAdapter`, `XrmForm`, `Skeleton`)

```tsx
// 1.x
this._adapter.updateView(context, ({ strategy, strategyVersion, labels, theme, onFormReady }) => ReactDOM.render(
    <PcfContextProvider context={context}><ThemeProvider theme={theme} applyTo='none'>
        <XrmForm key={strategyVersion} strategy={strategy} labels={labels} onFormReady={p => onFormReady(p.formContext)} components={{ ribbon: { onRenderCommandBar: () => <></> } }} />
    </ThemeProvider></PcfContextProvider>, this._container), () => ReactDOM.render(<Skeleton />, this._container))

// 2.x
import { Form, IPcfXrmFormEntryInputs, LabelsProvider, PcfApp, PcfXrmFormEntry } from '@talxis/base-controls'
private _entry = new PcfXrmFormEntry<IInputs>()
this._entry.updateView(context, props => ReactDOM.render(<PcfApp context={props.context}>
    <LabelsProvider labels={props.labels}>
        <Form.Xrm.Root key={props.loadVersion} onLoad={props.onLoad}
            onFormReady={({ formContext }) => props.onFormReady(formContext)}
            components={enableRibbon ? undefined : { ribbon: { onRender: () => null } }} />
    </LabelsProvider>
</PcfApp>, props.container), container => ReactDOM.render(<Form.Ui.Skeleton />, container))
```

Watch: `init`/`destroy` and the manifest inputs (`ClientApiWebResourceName`, `ClientApiConfigFunctionName`, `ClientApiFormContextFunctionName`, `Height`) are unchanged; the web resource's `setConfig(IFormConfig)` is unchanged; its `formContext` returns dates as `Date` ([Changed values](#changed-values)). Drop the `ThemeProvider`: `PcfApp` themes from `context.fluentDesignLanguage`. Full recipe: `pcf.md`.
