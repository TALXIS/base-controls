# Form

`Form` edits one `IRecord`, laid out in tabs, columns, sections and cells, each field drawn by the Base Controls field control for its data type; it tracks unsaved changes, validates before every save, saves through the record's provider and shows what stopped a save. `Form.Xrm` draws the same parts from a Dataverse FormXml and hands your scripts a Dataverse-style `formContext`. `Form` does not run on the shared runtime host: your code reaches it through `onFormReady` (an `IFormApi`), the events of `Form`, and `useForm()` inside it.

## Imports

```ts
import {
  Form, createMemoryRecord,
  useForm, useField, useFieldName, useValidationSummary,
  FORM_LABELS, LabelsProvider, NotificationMessageBar,
  NestedControlRenderer, BaseControls, defineBaseControl,
  App, usePcfContext,
} from '@talxis/base-controls';
import type {
  IFormProps, IFormApi, IApiField, IFormEventProps, IFormAfterSaveParameters, IValidation, IFormLoadResult,
  IControlComponents, IControlRenderProps, IControlErrorRenderProps, FormSaveState, IFormUi, TabLikeChild,
  IMemoryRecordParameters,
  IXrmFormProps, IXrmFormComponents, IXrmFormContext, IXrmFormLoadResult, IOnXrmFormReadyParameters,
  IXrmDataContext, IXrmUiContext, IXrmEntityContext,
  IXrmAttributeContext, IXrmControlContext, IXrmTabContext, IXrmSectionContext,
} from '@talxis/base-controls';
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data';
import type { IColumn, IRecord, IField, IRecordSaveOperationResult } from '@talxis/base-controls/data';
```

`IForm`, `IFormEvents`, `IFormSaveRequest` and `FormSaveBlocker` exported from the root are FormV2's, not `Form`'s. Type what `useForm()` returns as `ReturnType<typeof useForm>`. The root's `Field` is the read-only display piece (`Field.Value`…), not `Form.Field`.

## Minimal usage

```tsx
import React from 'react';
import ReactDOM from 'react-dom';
import { App, createMemoryRecord, Form } from '@talxis/base-controls';
import { DataTypes } from '@talxis/base-controls/data';

// outside the component: onLoad hands the same record on every load
const account = createMemoryRecord({
  columns: [
    // RequiredLevel 2 makes the column required wherever it is edited
    { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
    { name: 'telephone1', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
    { name: 'creditlimit', displayName: 'Credit limit', dataType: DataTypes.Currency },
  ],
  data: { accountid: '3f2b8c1e-5d4a-4e7b-9c61-2a8f0d7e4b15', name: 'Contoso Ltd.', telephone1: '+420 123 456 789', creditlimit: 40000 },
  metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
  save: async record => {
    const fields = record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name);
    await fetch(`/api/accounts/${record.getRecordId()}`, { method: 'PATCH', body: JSON.stringify(record.toRawData()) });
    return { recordId: record.getRecordId(), success: true, fields };
  },
});

const AccountForm = () => {
  const [tab, setTab] = React.useState('general');
  return <Form.Root onLoad={async () => ({ record: account })}>
    <Form.Ribbon />
    <Form.Notifications />
    <Form.Tabs expandedTab={tab} onTabChange={setTab}>
      <Form.Tab id='general' label='General'>
        <Form.Column>
          <Form.Section label='Account' layout={{ lg: 2 }}>
            <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='telephone1'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
          </Form.Section>
        </Form.Column>
      </Form.Tab>
      <Form.Tab id='terms' label='Terms'>
        <Form.Column>
          <Form.Section label='Terms'>
            <Form.Field name='creditlimit'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
          </Form.Section>
        </Form.Column>
      </Form.Tab>
    </Form.Tabs>
  </Form.Root>;
};

ReactDOM.render(<App><AccountForm /></App>, document.getElementById('root'));
```

## API

### Parts (`Form.*`, nest outermost first; leave out any you do not need)

| Part | Does |
|---|---|
| `Form.Root` | Loads the record through `onLoad`, owns validation, dirty tracking and saving. Shows `Form.Ui.Skeleton` until `onLoad` resolves. |
| `Form.Ribbon` | **Save**, *Saving...*/*Saved!*, and *Unsaved changes* while dirty. |
| `Form.Notifications` | Your `messages`, then the validation summary. |
| `Form.Tabs` / `Form.Tab` | Controlled tab strip (Fluent `Pivot`, overflow into a menu) and one tab's grid of columns. Optional: sections may sit directly in `Form`. |
| `Form.Column` | One column of its tab's grid. |
| `Form.Section` | A titled box with its own grid of cells. |
| `Form.Field` | Binds what is inside it to one column; sets the requirement and extra validation on this form. |
| `Form.Cell` | Label, required mark, lock, and the content. |
| `Form.Control` | The Base Controls field for the column's data type, plus the error under it after a save. |
| `Form.Xrm.Root` | The form drawn from a Dataverse FormXml (below). The other `Form.Xrm.*` parts are what it draws from the FormXml. |
| `Form.Ui` | `Tabs` (+ `.Pivot`, `.Pivot.Headers`), `Tab`, `Section`, `Column`, `Cell`, `Control.Error`, `Ribbon.CommandBar`, `Skeleton` (`sectionCount?` 6, `fieldsPerSection?` 5, `showRibbon?` `true`, `showNotifications?` `false`) as plain UI with no record. |

### `Form.Root` props (`IFormProps`)

| Prop | Type | Default | Notes |
|---|---|---|---|
| `onLoad` | `() => Promise<{ record: IRecord }>` | required | Runs at mount and on `reload()` only. When it throws, `onError` gets the message and the skeleton stays. The record is edited in place and never destroyed. |
| `enableAutoSave` | `boolean` | `false` | Read at mount. Saves after each change that reaches the record (a text field on blur); values set in the same task save once; a change during a save saves after it. |
| `onFormReady` | `(api: IFormApi) => void` | – | After each load, with a new api. |
| `onFieldValueChanged` | `(fieldName: string, newValue: any) => void` | – | From the user or code. |
| `onDirtyStateChanged` | `(isDirty: boolean) => void` | – | First unsaved change / last one gone. |
| `onBeforeSave` | `() => void` | – | A save starts, before validation. |
| `onAfterSave` | `(parameters: { success: boolean }) => void` | – | `false` when a field failed, a save blocker stopped it, or the record refused it. Not raised when the save threw. |
| `onValidationSummaryChanged` | `(summary: IValidation[]) => void` | – | Each save makes a new summary. |
| `onError` | `(message: string, details?: unknown) => void` | – | `onLoad` threw, or a save threw (a blocker or the record's save). |
| `children` | `ReactNode` | – | The parts. |

Events are read live (latest props).

### `createMemoryRecord(parameters: IMemoryRecordParameters): IRecord`

| Parameter | Type | Notes |
|---|---|---|
| `columns` | `IColumn[]` | `{ name, displayName, dataType, isPrimary?, metadata? }`; `metadata.RequiredLevel` (0–2; a column's 3 reads as none, so recommend with `Form.Field requiredLevel={3}`), `MaxLength`, `MinValue`, `MaxValue`, `OptionSet: [{ Value, Label, Color }]`, `Targets` for lookups. |
| `data` | `{ [column: string]: any }` | Shaped as the Dataverse Web API returns it; lookups as `_x_value`, `_x_value@OData.Community.Display.V1.FormattedValue`, `_x_value@Microsoft.Dynamics.CRM.lookuplogicalname`. |
| `metadata` | `{ PrimaryIdAttribute: string; PrimaryNameAttribute: string }` | |
| `save` | `(record: IRecord) => Promise<IRecordSaveOperationResult>` | Optional. Called before the change is committed in memory; `{ recordId, success, fields, errors?: { fieldName?, message }[] }`. `success: false` commits nothing and shows `errors`; a throw fails the save with its message. Without it, a save only commits in memory. |

Any provider's record works too: `onLoad: async () => ({ record: provider.getRecordsMap()[id] })` saves through that provider.

### Layout props (all live)

| Part | Props |
|---|---|
| `Form.Tabs` | `expandedTab: string` (required), `onTabChange: (tabId: string) => void` (required), `children: Form.Tab elements`, `components?`. Throws if a child has no `id`. |
| `Form.Tab` | `id: string` (unique; `data-id`), `label?` (defaults to `id`), `layout?: Partial<{ lg; md; sm; xs }>`, `style?`, `onColumnsPerRowChanged?: (columnsPerRow: number) => void`. |
| `Form.Column` | `id?` (`data-id="column-{id}"`), `colspan?` (capped at columns per row), `style?`. |
| `Form.Section` | `id?` (`data-id="section-{id}"`), `label?`, `layout?`, `showLabel?` (default `true`), `showBar?` (default `true`), `visible?` (`false` → `display: none`), `labelWidth?` (px, default 115), `cellLabelPosition?: 'Top' \| 'Left'` (default `'Left'`), `cellLabelCollapseBreakpoint?` (px, default 371: narrower sections put labels on top). |
| `Form.Cell` | `id?` (`data-id="cell-{id}"`), `label?` (default: the bound column's `displayName`; `label=''` hides it), `colspan?`, `rowspan?`, `requiredLevel?: RequiredLevelEnum` (only changes the mark; default: the field's), `children`. |

Breakpoints are chosen from each tab's/section's own width, not the window's:

| Breakpoint | Width | Columns when left out |
|---|---|---|
| `lg` | > 996px | the number of children (columns of a tab, cells of a section) |
| `md` | 769–996px | `min(lg, 3)` |
| `sm` | 481–768px | `min(lg, 2)` |
| `xs` | ≤ 480px | `1` |

### `Form.Field`, `Form.Control`, `Form.Ribbon`, `Form.Notifications`

| Part | Prop | Type | Notes |
|---|---|---|---|
| `Form.Field` | `name` | `string` | The column. Two fields of one name share the value. |
| | `requiredLevel` | `RequiredLevelEnum \| null` | `0` None, `1` SystemRequired, `2` ApplicationRequired, `3` Recommended. Replaces the column's on this form; `null` gives the column's back; leaving the prop out keeps the last value. |
| | `validation` | `{ error: boolean; errorMessage: string } \| null` | Checked before the record's own checks; `null` removes it; leaving it out keeps the last. |
| `Form.Control` | `disabled` | `boolean` | Read-only, lock by the label. Default `false`. |
| | `id` | `string` | Handed to `onRenderControl` (the FormXml control id in `Form.Xrm`). |
| | `components` | `Partial<IControlComponents>` | See slots. Outside a `Form.Field` it draws an error: unbound controls are not supported. |
| `Form.Ribbon` | `onSave` | `() => void` | Replaces what **Save** does. |
| | `components` | `{ onRender }` (slot below) | |
| `Form.Notifications` | `messages` | `INotificationMessage[]` = `{ text /* HTML */, level: 'ERROR' \| 'WARNING' \| 'INFO' \| 'SUCCESS', onDismiss?, id? }[]` | Shown before the validation summary; several fold into one bar headed by their count. |
| | `components` | `{ onRender }` (slot below) | |

### Validation and required levels

| Level | Field | Stops a save when empty |
|---|---|---|
| None (0) | no mark | no (but a column whose metadata is required is still refused by the record) |
| SystemRequired (1), ApplicationRequired (2) | red `*` | yes |
| Recommended (3) | blue `+`, only when set by `Form.Field requiredLevel` | never |

A save checks **every column of the record**, shown or not: the field's `validation`, then its requirement, then the record's checks (`MaxLength`, `MinValue`, `MaxValue`, email/URL format, unparsable input). Errors show under controls only after the first save attempt, then update live. `requiredLevel`/`validation` of a `Form.Field` written directly in `Form`'s JSX count even on tabs never opened; those inside your own components count once rendered.

### `IFormApi` (from `onFormReady`)

| Member | Signature |
|---|---|
| `getData()` | `() => { [key: string]: any }` (unsaved and invalid values included) |
| `getField(name)` | `(fieldName: string) => IApiField` = `{ getValue(): any; setValue(value: any): void }` (it is the record's `IField`) |
| `reload()` | `() => void` — runs `onLoad` again behind the skeleton; a new api follows |

### `useForm()` (inside `Form`; throws outside)

Does not re-render on change; subscribe to `events` or use `useField`/`useValidationSummary`.

| Member | Signature / notes |
|---|---|
| `events` | `addEventListener(name, listener)` returns the remover; `Form`'s events plus `onReloadRequested()`, `onDestroyed()`. |
| `save()` | `() => Promise<void>`; resolves when the save ends; rejects when a blocker or the record's save throws (after `onError`). |
| `isDirty()`, `isValid()` | |
| `getRecord()`, `getData()`, `getField(name)`, `getFields()`, `getMetadata()`, `getRecordReference()` | `getField` returns `IField`: `getValue`, `setValue`, `getFormattedValue`, `getColumn`, `isDirty`, `isValid`… |
| `getValidationSummary()` | `IValidation[]` of the last save: `{ fieldName?, error, errorMessage }`. |
| `addSaveBlocker(blocker)` | `(request: { isBlocked: boolean }) => void \| Promise<void>`; runs before every save once the fields pass; set `request.isBlocked = true` to stop it. Returns the remover. |
| `setFieldRequiredLevel(name, level \| null)`, `setFieldValid(name, validation \| null)` | What `Form.Field` props do. |
| `getFieldRequiredLevel(name)`, `getFieldValidation(name)` | `'none' \| 'required' \| 'recommended'`; `{ error, errorMessage }`. |
| `saveOperationPerformed` | `true` after the first save attempt. |
| `reload()` | Same as the api's. |

### Hooks

| Hook | Returns |
|---|---|
| `useField(name?)` | `IField \| null`: the named field, else the field of the surrounding `Form.Field`, else `null`. Re-renders when its value changes and after each save. |
| `useFieldName()` | `string \| null`: the surrounding `Form.Field`'s name. |
| `useValidationSummary()` | `IValidation[]`, re-rendering when it changes. |

### `Form.Xrm.Root` (FormXml-driven)

Built on `Form`; draws `Form.Ribbon`, `Form.Notifications` and `Form.Tabs` from the FormXml.

| Prop | Type | Notes |
|---|---|---|
| `onLoad` | `() => Promise<{ record: IRecord; formXml: string }>` | Required. Runs at mount, on `api.reload()` and on `formContext.data.refresh()`. |
| `onFormReady` | `(parameters: { formContext: IXrmFormContext; api: IFormApi }) => void` | After each load; the form is fully loaded. Register OnLoad/OnChange/OnSave handlers here; `data.addOnLoad`/`ui.addOnLoad` handlers run once the form is drawn. |
| `enableAutoSave` | `boolean` | As `Form`. |
| `components` | `Partial<IXrmFormComponents>` | `control`, `tabs`, `ribbon`, `notifications`. |
| `onFieldValueChanged`, `onDirtyStateChanged`, `onValidationSummaryChanged`, `onBeforeSave`, `onAfterSave`, `onError` | | As `Form`. |

What it reads from FormXml: `tab` (`name`, `visible`, `showlabel`, `expanded`, labels), `column` (`width`), `section` (`name`, `columns` — one digit per column, `11` = two; `visible`, `showlabel`, `celllabelposition`, `labelwidth`), `cell` (`colspan`, `rowspan`, `visible`, `showlabel`, labels), `control` (`id`, `datafieldname`, `disabled`). Labels pick the user's `languagecode` (`usePcfContext().userSettings.languageId`), else 1033, else the first. Not drawn: header, footer, navigation, form libraries. A control without `datafieldname` (subgrid, web resource) shows an error. The record needs a column for every `datafieldname`.

`IXrmFormContext` members:

| Object | Members |
|---|---|
| `formContext` | `data`, `ui`, `getAttribute(name)`, `getControl(name)` (control `id` in FormXml) |
| `data` | `entity`, `attributes`, `getIsDirty()`, `isValid()`, `save()`, `refresh()`, `addOnLoad()`, `removeOnLoad()` |
| `data.entity` | `attributes`, `getId()`, `getEntityName()`, `getEntityReference()`, `getPrimaryAttributeValue()`, `isValid()`, `save()`, `addOnSave()`, `removeOnSave()` |
| attribute | `controls`, `getName()`, `getAttributeType()`, `getValue()`, `setValue()`, `getIsDirty()`, `getRequiredLevel()`, `setRequiredLevel('none' \| 'required' \| 'recommended')`, `isValid()`, `setIsValid(isValid, message?)`, `getSubmitMode()`, `getUserPrivilege()`, `addOnChange()`, `removeOnChange()`, `fireOnChange()` |
| `ui` | `tabs`, `controls`, `getFormType()`, `setFormNotification(message, level, uniqueId)`, `clearFormNotification(uniqueId)`, `addOnLoad()`, `removeOnLoad()` |
| tab | `sections`, `getName()`, `getLabel()`, `setLabel()`, `getVisible()`, `setVisible()`, `getDisplayState()`, `setFocus()` (opens it), `addTabStateChange()`, `removeTabStateChange()` |
| section | `controls`, `getName()`, `getLabel()`, `setLabel()`, `getVisible()`, `setVisible()` |
| control | `getName()`, `getControlType()`, `getAttribute()`, `getLabel()`, `setLabel()`, `getVisible()`, `setVisible()`, `getDisabled()`, `setDisabled()` |

Differences from Dataverse: handlers other than OnSave get `{}` as execution context; `getFormType()` always returns `2` (Update); `save()`/`refresh()` ignore their arguments; `tab.setDisplayState()` throws (use `setFocus()`); `control.focus/addNotification/clearNotification`, `attribute.addOption/removeOption/setSubmitMode`, `ui.refreshRibbon/setFormEntityName/close` throw *is not implemented*; `process`, `navigation`, `formSelector`, `quickForms`, `footerSection` are empty. `setValue()` does not run `addOnChange` handlers (as in Dataverse): call `fireOnChange()`. `addOnSave` handlers run before every save (ribbon, auto-save, `data.save()`), only once every value is valid; `context.getEventArgs().preventDefault()` cancels; a returned promise is awaited. `data.refresh()` calls `onFormReady` again with a new `formContext`; handlers on the old one are gone.

PCF hosting: `PcfXrmFormEntry` (from the root) runs a client-API web resource (`ClientApiWebResourceName`, `ClientApiConfigFunctionName`, optional `ClientApiFormContextFunctionName`, `Height`) whose config function calls `setConfig({ formXml, columns, metadata, data?, onSave? })`; its `updateView(context, onRenderForm, onRenderLoading?)` calls `onRenderLoading(container)` until the config is set, then hands `onRenderForm` `{ container, context, onLoad, loadVersion, labels, theme, onFormReady }` to render `<Form.Xrm.Root key={loadVersion} onLoad={onLoad} onFormReady={({ formContext }) => onFormReady(formContext)} />` inside `<PcfApp context={context}><LabelsProvider labels={labels}>`. Full recipe and pitfalls: `pcf.md`.

### `FormV2` (separate, experimental)

A different form on the shared runtime host (`RuntimeHost`): `FormV2.Root` with `onLoad: (form) => ({ record })`, `modules?`, `enableAutoSave?`, `onSetup?`, `onReady?`, `className?`, `components?` (`skeleton` plus host slots); parts `FormV2.Tabs` (`defaultTab?`), `FormV2.Tab` (`name`, `label?`, `visible?`, `layout?`), `FormV2.Column`, `FormV2.Section` (`name`, `label?`, `visible?`, composed of `Section.Header`/`.Start`/`.End`, `Section.Title`, `Section.Body` (`layout?`, `cellLabelPosition?`), `Section.Footer`), `FormV2.Control` (`field`, `name?`, `label?`, `visible?`, `disabled?`, `colspan?`, `rowspan?`), `FormV2.Notifications`, `FormV2.Ui`. `useFormV2()` returns its `IForm`: `tabs`/`sections`/`controls` registries (`get(name)`, `find`, `getAll`), each part with `setVisible`, `setLabel`, `setDisabled`, `setActive`; `events.onAfterSave(success: boolean)`, `onSaveFailed`. It is experimental; prefer `Form` unless you need parts found by name before their tab opens. None of `Form`'s hooks work inside it.

### The fields layer

`Form.Control` renders `NestedControlRenderer` with `ControlName: BaseControls.GetControlNameForDataType(column.dataType)`:

| Data type | Field control |
|---|---|
| `Currency`, `Whole.None`, `Decimal` | `Decimal` |
| `DateAndTime.DateAndTime`, `DateAndTime.DateOnly` | `DateTime` |
| `Lookup.Simple`, `.Customer`, `.Owner`, `.Regarding` | `Lookup` (needs `window.Xrm`) |
| `OptionSet` | `OptionSet` |
| `MultiSelectPicklist` | `MultiSelectOptionSet` |
| `TwoOptions` | `TwoOptions` |
| `Whole.Duration` | `Duration` |
| anything else (`SingleLine.*`, `Multiple`…) | `TextField` |

Each field control (`TextField`, `Decimal`, `DateTime`, `Duration`, `Lookup`, `OptionSet`, `MultiSelectOptionSet`, `TwoOptions`) is a PCF-shaped component exported from the root: props `{ context: IPcfContext; parameters; onNotifyOutputChanged?(outputs); onOverrideComponentProps? }`. `NestedControlRenderer` takes `{ context, parameters: { ControlName, Bindings: { value: { type, value, formattedValue?, isStatic, error?, errorMessage?, metadata? } }, ControlStates?: { isControlDisabled }, LoadingType? }, onNotifyOutputChanged }`; a `ControlName` that is not a base control loads a custom PCF. `defineBaseControl(name, component)` registers a base control living outside the fields layer.

On its own a field control takes `parameters.value: { raw, error?, errorMessage? }` plus its own flags (`ShowErrorMessage`, `EnableCopyButton`, `EnableDeleteButton`, ...) and reports `{ value }` to `onNotifyOutputChanged`: `TextField`, `Decimal`, `DateTime` and `Duration` when the user leaves them or picks from their calendar or list, the others on each change. It does not keep the value; store it and hand it back as `raw`.

- `ShowErrorMessage` unset or `{ raw: false }` hides the whole error: the message and the red outline. Pass `ShowErrorMessage: { raw: true }` to show `value.error`/`errorMessage` on a field of your own.
- For a minimum or maximum, keep what the user typed and report it: hand back `{ raw, error: true, errorMessage: 'At most 100.' }`. Do not clamp in `onNotifyOutputChanged`: the field resets its text only when `raw` changes, so typing 150 over a stored 100 and clamping back to 100 leaves 150 on screen.

Lay out standalone fields with the form's plain UI rather than your own cards, rows or labels: one `Form.Ui.Section label` holding a `Form.Ui.Cell label` per field, the field control inside the cell. It needs no record and draws no ribbon. A total or summary goes in a cell too, as a field with a read-only context. Reach for `Form` + `Form.Section` + `Form.Control` only when the fields edit a record.

```tsx
import React from 'react'
import { Duration, Form, TextField, usePcfContext } from '@talxis/base-controls'

export const WorkshopFields = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [title, setTitle] = React.useState<string | null>('Latte art')
    const [minutes, setMinutes] = React.useState<number | null>(90)
    return <Form.Ui.Section label='New workshop'>
        <Form.Ui.Cell label='Title'>
            <TextField context={context} parameters={{ value: { raw: title, type: 'SingleLine.Text' } }} onNotifyOutputChanged={outputs => setTitle(outputs.value || null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell label='Length'>
            <Duration context={context} parameters={{ value: { raw: minutes } }} onNotifyOutputChanged={outputs => setMinutes(typeof outputs.value === 'number' ? outputs.value : null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell label='With a break'>
            <Duration context={readOnlyContext} parameters={{ value: { raw: (minutes ?? 0) + 15 } }} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
```

`Form.Ui.Section` takes `label?`, `layout?: { lg, md, sm, xs }` (cells per row; one row of all cells by default, fewer on narrow widths), `cellLabelPosition?: 'Top' | 'Left'` (left above 371 px by default), `labelWidth?`. `Form.Ui.Cell` takes `label?`, `id?` (drawn as `data-id="cell-<id>"`), `colspan?`, `rowspan?`, `requiredLevel?`. Constrain the section's width with a parent; it fills what it is given.

## Extension points

### Slots (all live)

| Where | Slots (exact signature) | Default |
|---|---|---|
| `Form.Control components` / `Form.Xrm components.control` | `onRender(props: HTMLAttributes<HTMLDivElement>): ReactNode` (wraps control + error); `onRenderControl(props: IControlRenderProps /* { field: IField; id?: string; disabled: boolean } */): ReactNode`; `onRenderError(props: { message: string }): ReactNode` | `onRenderControl`: `Form.Control.Renderer`; `onRenderError`: `Form.Ui.Control.Error` |
| `Form.Tabs components` / `Form.Xrm components.tabs` | `onRender(props /* { tabs: { id; label }[]; selectedTabId; children /* open tab */; onSelect(tabId) } */)` | `Form.Ui.Tabs.Pivot` |
| `Form.Ui.Tabs.Pivot` (inside the default tabs) | `onRender(HTMLAttributes)`, `onRenderHeaders(props: { className; tabs; selectedTabId; onSelect })`, `onRenderContent(HTMLAttributes)` | `onRenderHeaders`: `Form.Ui.Tabs.Pivot.Headers`; the rest `<div {...props} />` |
| `Form.Ribbon components` / `Form.Xrm components.ribbon` | `onRender(props /* { className; saveState: 'save' \| 'saving' \| 'saved'; saveText; unsavedChangesText?; onSave() } */)` | `Form.Ui.Ribbon.CommandBar` (Fluent `CommandBar`) |
| `Form.Notifications components` / `Form.Xrm components.notifications` | `onRender(props: { messages: INotificationMessage[] })` (yours, then validation) | `<NotificationMessageBar.Root {...props} />` |

The control's error and the lock stay drawn by `Form.Control`/`Form.Cell` when you replace `onRenderControl`. `Form.Xrm`'s `control` slot gets every FormXml control: switch on `props.id` and hand the rest to `<Form.Control.Renderer {...props} />`.

### Other extension points

- Save blockers: `useForm().addSaveBlocker(blocker)` (Form.Xrm: `data.entity.addOnSave`).
- Events: `Form` props, or `useForm().events.addEventListener(...)`.
- Labels: `FORM_LABELS` keys `form.save`, `form.saving`, `form.saved`, `form.unsavedChanges`; translations `FORM_LABELS_CS`, `_PL`, `_HU`, `_SV`. Override with `App`'s `labels`, or `<LabelsProvider labels={{ 'form.save': 'Store' }}>` around one form.
- A field control of your own: `onRenderControl` + `useField()`; or `defineBaseControl`.

## Recipes

**To check a value with your own rule**:
```tsx
const validatePhone = (phone: string | null) => phone && !phone.startsWith('+')
  ? { error: true, errorMessage: 'Start with the country code, such as +420.' }
  : { error: false, errorMessage: '' };
const AccountForm = () => {
  const [phoneValidation, setPhoneValidation] = React.useState(validatePhone(account.getValue('telephone1')));
  return <Form.Root onLoad={async () => ({ record: account })}
    onFieldValueChanged={(name, value) => name === 'telephone1' && setPhoneValidation(validatePhone(value))}>
    <Form.Ribbon /><Form.Notifications />
    <Form.Section label='Account'>
      <Form.Field name='telephone1' validation={phoneValidation}><Form.Cell><Form.Control /></Form.Cell></Form.Field>
      {/* 2 = ApplicationRequired on this form; 3 = Recommended mark only */}
      <Form.Field name='emailaddress1' requiredLevel={2}><Form.Cell><Form.Control /></Form.Cell></Form.Field>
      <Form.Field name='customersince'><Form.Cell><Form.Control disabled /></Form.Cell></Form.Field>
    </Form.Section>
  </Form.Root>;
};
```

**To refuse a save from your API and show why**: return `success: false` with errors from `createMemoryRecord`'s `save`.
```ts
save: async record => {
  const fields = record.getFields().filter(f => f.isDirty()).map(f => f.getColumn().name);
  if (record.getValue('creditlimit') > 50000) {
    return { recordId: record.getRecordId(), success: false, fields, errors: [{ fieldName: 'creditlimit', message: 'Over 50,000 needs approval.' }] };
  }
  return { recordId: record.getRecordId(), success: true, fields };
},
```

**To save as the user goes**: `<Form.Root onLoad={…} enableAutoSave>`.

**To switch records**: give `Form` a new `key`.
```tsx
<Form.Root key={recordId} onLoad={async () => ({ record: provider.getRecordsMap()[recordId] })}>…</Form.Root>
```

**To drive the form from outside**:
```tsx
const apiRef = React.useRef<IFormApi>();
<DefaultButton text='Set phone' onClick={() => apiRef.current?.getField('telephone1').setValue('+420 800 123 456')} />
<Form.Root onLoad={…} onFormReady={api => { apiRef.current = api; }} onAfterSave={({ success }) => console.log(success)}>…</Form.Root>
```

**To build a save bar inside the form, with a confirm before every save**:
```tsx
const SaveBar = () => {
  const form = useForm();
  const name = useField('name');
  const { navigation } = usePcfContext();
  const [isDirty, setIsDirty] = React.useState(form.isDirty());
  React.useEffect(() => form.events.addEventListener('onDirtyStateChanged', setIsDirty), [form]);
  React.useEffect(() => form.addSaveBlocker(async request => {
    const { confirmed } = await navigation.openConfirmDialog({ text: `Save ${form.getRecord().getValue('name')}?` });
    request.isBlocked = !confirmed;
  }), [form]);
  const save = async () => { try { await form.save(); } catch { /* already reported to onError */ } };
  return <Stack horizontal horizontalAlign='space-between'>
    <Text variant='large'>{name?.getValue()}</Text>
    <PrimaryButton text='Save' disabled={!isDirty} onClick={save} />
  </Stack>;
};
```

**To draw a field with your own control**:
```tsx
const RatingControl = (props: { disabled?: boolean }) => {
  const field = useField()!;
  return <Rating max={5} rating={field.getValue() ?? 0} disabled={props.disabled} onChange={(_, rating) => field.setValue(rating ?? null)} />;
};
<Form.Field name='rating'><Form.Cell>
  <Form.Control components={{ onRenderControl: props => <RatingControl disabled={props.disabled} /> }} />
</Form.Cell></Form.Field>
{/* a cell outside a field holds anything */}
<Form.Cell label='Last contact'><Text>Called on 2 November</Text></Form.Cell>
```

**To draw the tabs as steps**:
```tsx
const StepTabs = (props: React.ComponentProps<typeof Form.Ui.Tabs.Pivot>) => {
  const index = props.tabs.findIndex(tab => tab.id === props.selectedTabId);
  return <>
    {props.tabs.map((tab, i) => <DefaultButton key={tab.id} primary={i === index} text={`${i + 1}. ${tab.label}`} onClick={() => props.onSelect(tab.id)} />)}
    {props.children}
    <DefaultButton text='Back' disabled={index === 0} onClick={() => props.onSelect(props.tabs[index - 1].id)} />
    <DefaultButton text='Next' disabled={index === props.tabs.length - 1} onClick={() => props.onSelect(props.tabs[index + 1].id)} />
  </>;
};
<Form.Tabs expandedTab={tab} onTabChange={setTab} components={{ onRender: props => <StepTabs {...props} /> }}>{/* Form.Tab elements */}</Form.Tabs>
```

**To add a ribbon command** (a component of yours can call `useForm()`):
```tsx
const AccountRibbon = (props: React.ComponentProps<typeof Form.Ui.Ribbon.CommandBar>) => {
  const form = useForm();
  const deactivate = async () => { form.getField('active').setValue(false); try { await form.save(); } catch { } };
  return <Stack horizontal verticalAlign='center'>
    <Form.Ui.Ribbon.CommandBar {...props} />
    <ActionButton text='Deactivate' iconProps={{ iconName: 'Blocked' }} onClick={deactivate} />
  </Stack>;
};
<Form.Ribbon components={{ onRender: props => <AccountRibbon {...props} /> }} />
```

**To show messages your own way**:
```tsx
const LEVELS = { ERROR: MessageBarType.error, WARNING: MessageBarType.warning, INFO: MessageBarType.info, SUCCESS: MessageBarType.success };
<Form.Notifications messages={[{ text: 'Key account.', level: 'INFO' }]} components={{ onRender: props => <>
  {props.messages.map((message, i) => <MessageBar key={i} messageBarType={LEVELS[message.level]}><span dangerouslySetInnerHTML={{ __html: message.text }} /></MessageBar>)}
</> }} />
```

**To lay out responsively**:
```tsx
<Form.Tab id='summary' label='Summary' layout={{ lg: 3 }} onColumnsPerRowChanged={setColumnsPerRow}>
  <Form.Column><Form.Section label='Contact' layout={{ lg: 1 }}>…</Form.Section></Form.Column>
  <Form.Column>…</Form.Column><Form.Column>…</Form.Column>
  <Form.Column colspan={3}>
    <Form.Section label='Notes' layout={{ lg: 3 }} cellLabelPosition='Top'>
      <Form.Field name='description'><Form.Cell colspan={2}><Form.Control /></Form.Cell></Form.Field>
    </Form.Section>
  </Form.Column>
</Form.Tab>
```

**To draw a Dataverse form from FormXml and script it**:
```tsx
const loadAccount = async () => ({
  record: createMemoryRecord({ columns: COLUMNS, data: ACCOUNT, metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' } }),
  formXml: FORM_XML, // <form><tabs><tab name="summary">…<control id="websiteurl" datafieldname="websiteurl" />…
});
<Form.Xrm.Root onLoad={loadAccount} onFormReady={({ formContext }) => {
  const website = formContext.getAttribute('websiteurl');
  website.addOnChange(() => website.setIsValid(!website.getValue() || website.getValue().startsWith('https://'), 'Use https://.'));
  formContext.data.entity.addOnSave(context => {
    if (formContext.getAttribute('creditonhold').getValue() && !formContext.getAttribute('description').getValue()) {
      context.getEventArgs().preventDefault();
      formContext.ui.setFormNotification('Say why the account is on hold.', 'ERROR', 'hold');
    }
  });
}} />
```

**To call `formContext` from your own buttons**: keep it in state.
```tsx
const [formContext, setFormContext] = React.useState<IXrmFormContext>();
<Toggle label='Digital only' disabled={!formContext} onChange={(_, on) => {
  formContext!.getControl('telephone1').setVisible(!on);
  formContext!.getAttribute('websiteurl').setRequiredLevel(on ? 'required' : 'none');
  formContext!.ui.tabs.get('details').setVisible(!on);
}} />
<Form.Xrm.Root onLoad={loadAccount} onFormReady={({ formContext }) => setFormContext(formContext)} />
```

**To replace one FormXml control and add a ribbon command in Form.Xrm**:
```tsx
<Form.Xrm.Root onLoad={loadAccount} components={{
  control: { onRenderControl: props => props.id === 'industrycode' ? <IndustryChoice disabled={props.disabled} /> : <Form.Control.Renderer {...props} /> },
  ribbon: { onRender: props => <Stack horizontal><Form.Ui.Ribbon.CommandBar {...props} /><ActionButton text='Release hold' onClick={() => formContext?.getAttribute('creditonhold').setValue(false)} /></Stack> },
}} />
```

## Pitfalls

- **Controls throw or never draw** without `App` above the form. Fix: wrap the app in `App`, passing the PCF `context` in a PCF (see `setup.md`).
- **Fluent warns *Some icons were re-registered***. `Form` calls `initializeIcons()` when its module loads, and `App` calls it again. Harmless; do not add a call of your own.
- **`reload()` keeps unsaved changes** when `onLoad` returns the same record (the form never resets it); it drops them only when `onLoad` builds a new record. Never build the record in the component body: it is rebuilt every render.
- **Changing `onLoad` or `enableAutoSave` does nothing** after mount. Fix: give `Form` a new `key`.
- **`createMemoryRecord({ onSave })` has no effect** → the parameter is `save`.
- **`useForm()` typed as the root `IForm`** fails to compile: that type is FormV2's. Fix: `ReturnType<typeof useForm>`.
- **Root `Field` vs `Form.Field`**: `Field.Value` etc. display values; `Form.Field` binds to the record.
- **`Form.Control` outside `Form.Field`** shows *Unbound controls are currently not supported.*
- **No error shows under a control** until the user has tried to save once.
- **A required column that is not on the form still blocks the save** (every record column is validated). Fix: `<Form.Field name='x' requiredLevel={0} />` anywhere in `Form`'s JSX, or fix the column metadata.
- **`requiredLevel`/`validation` inside your own component don't count** until it renders (e.g. a never-opened tab). Fix: write those `Form.Field`s directly in `Form`'s JSX.
- **Removing the `validation` prop keeps the last value**. Fix: pass `null` (or `{ error: false, errorMessage: '' }`).
- **Required mark missing** when the cell has no label (`label=''`, or a FormXml cell with no `<labels>` / `showlabel="false"`): the mark is drawn only beside a label.
- **`Form.Tabs` is controlled**: both `expandedTab` and `onTabChange` are required; every child needs an `id` or it throws.
- **Breakpoints follow the container width**, not the window: a form in a 600px panel uses `sm`.
- **`form.save()` rejects** when a save blocker or the record's save throws; **Save** and auto-save swallow it after `onError`. Fix: `try { await form.save() } catch {}` in your handlers.
- **`useForm()` does not re-render**. Fix: `useField`, `useValidationSummary`, or subscribe to `form.events` in an effect (returning the remover).
- **`Lookup` throws *Utility.getEntityMetadata is not implemented*** outside a model-driven app: it reads each target's metadata from `window.Xrm`. Fix: pass `onSearch`, and after `App` has made the fallback `Xrm`, `Object.assign(window.Xrm.Utility, { getEntityMetadata: async name => ({ LogicalName, DisplayName }) })`. Its record click and New record call `context.navigation.openForm`, which throws there too: set `EnableNavigation`/`IsInlineNewEnabled` to `false`, or hand it a context whose `openForm` returns `{ savedEntityReference }`.
- **A field control is read only only through `context.mode.isControlDisabled`**; `ForceDisable` is read by nothing. Fix: `context={{ ...context, mode: { ...context.mode, isControlDisabled: true } }}`.
- **A `Decimal` of `type: 'Currency'` starts empty** without `value.formatted`. Fix: `formatted: context.formatting.formatCurrency(raw, precision)`; text written with a symbol other than the user's does not parse back.
- **`Decimal` and `Duration` report text that does not parse as the text itself**, though `outputs.value` is typed `number`. Check `typeof outputs.value === 'number'`. `DateTime` can do the same with a string; check `isDate(outputs.value)` (`isDate` from `@talxis/base-controls/data`), as `instanceof Date` is false for a date from another window.
- **`TwoOptions` ignores `onOverrideComponentProps`** and never shows `errorMessage`.
- **`Duration` writes typed text only when focus leaves the whole field**: Tab first lands on its own chevron button, and Enter commits only text that matches a choice.
- **A field of your own shows no error**: `ShowErrorMessage` is off unless given, and off hides the red outline too. Fix: `ShowErrorMessage: { raw: true }`.
- **A clamped value leaves the typed text on screen** when the clamp returns the value already stored. Fix: report `error`/`errorMessage` on the value instead of clamping.
- **`DateTime` with `minDate`/`maxDate` still takes typed dates outside them.** Fix: `allowTextInput: false` in `onOverrideComponentProps`.
- **`DateTime` with `error` set puts back the last valid date** when the user types text that is not a date, even a date they cleared before.
- **Form.Xrm: no visible tab throws** *No visible tabs found in form XML*; don't hide the last visible tab.
- **Form.Xrm: `attribute.setValue()` does not fire `addOnChange` handlers**. Fix: call `fireOnChange()` after it.
- **Form.Xrm: handlers vanish after `data.refresh()`/`api.reload()`** → a new `formContext` is handed to `onFormReady`; register there, not once.
- **Form.Xrm: `addOnSave(context => …)` leaves `context` implicitly `any`** under `strict`: the handler type is a union. Fix: type it, `(context: Xrm.Events.SaveEventContext) => …`.
- **Form.Xrm: form libraries in FormXml are not loaded**; run their code in `onFormReady`. `getFormType()` is always `2`; unimplemented members throw.
- **Form.Xrm: a subgrid/web resource control** (no `datafieldname`) shows an error in its cell.
- **Slot props are not the parts' props**: `Form.Tabs`' `onRender` gets `{ tabs, selectedTabId, children, onSelect }` (not `expandedTab`/`onTabChange`), and `Form.Ribbon`'s gets `React.ComponentProps<typeof Form.Ui.Ribbon.CommandBar>` (not Fluent's `ICommandBarProps`).
- **Root `TextField`, `OptionSet`, `DateTime`… are Base Controls field controls** (PCF-shaped props), not Fluent's components of the same name. Alias one import when you need both.
