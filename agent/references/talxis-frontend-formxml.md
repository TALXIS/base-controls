# Forms from a Dataverse FormXml

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers forms laid out by a FormXml, scripting them with `formContext`, hosting them in a PCF, and `FormV2`.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

`Form.Xrm.Root` draws a form from a FormXml and hands your code a Dataverse-style `formContext`. Read this when the layout comes from Dataverse or a form script must keep working. A form you lay out in code is simpler and does more: `talxis-frontend-form.md`, which also explains saving, refused saves and rules on the record; all of it is the same here.

## Draw a form from a FormXml and script it

```tsx
import ReactDOM from 'react-dom'
import { App, createMemoryRecord, Form } from '@talxis/frontend'
import type { IXrmFormContext } from '@talxis/frontend'
import { DataTypes } from '@talxis/frontend/data'
import type { IColumn } from '@talxis/frontend/data'

const FORM_XML = `<form><tabs>
  <tab name="general" id="general" expanded="true">
    <labels><label description="General" languagecode="1033" /></labels>
    <columns><column width="100%"><sections>
      <section name="account" columns="11">
        <labels><label description="Account" languagecode="1033" /></labels>
        <rows>
          <row>
            <cell><labels><label description="Account name" languagecode="1033" /></labels><control id="name" datafieldname="name" /></cell>
            <cell><labels><label description="Website" languagecode="1033" /></labels><control id="websiteurl" datafieldname="websiteurl" /></cell>
          </row>
          <row>
            <cell><labels><label description="Credit hold" languagecode="1033" /></labels><control id="creditonhold" datafieldname="creditonhold" /></cell>
            <cell><labels><label description="Reason" languagecode="1033" /></labels><control id="holdreason" datafieldname="holdreason" /></cell>
          </row>
        </rows>
      </section>
    </sections></column></columns>
  </tab>
</tabs></form>`

//one for every datafieldname
const COLUMNS: IColumn[] = [
  { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
  { name: 'websiteurl', displayName: 'Website', dataType: DataTypes.SingleLineUrl },
  { name: 'creditonhold', displayName: 'Credit hold', dataType: DataTypes.TwoOptions },
  { name: 'holdreason', displayName: 'Reason', dataType: DataTypes.SingleLineText },
]

const loadAccount = async () => ({
  formXml: FORM_XML,
  record: createMemoryRecord({
    columns: COLUMNS,
    data: { accountid: 'a1', name: 'Contoso Ltd.', websiteurl: 'https://contoso.com', creditonhold: false, holdreason: null },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
    save: async record => {
      //your API; a refusal returns success: false with errors
      return { recordId: record.getRecordId(), success: true, fields: [] }
    },
  }),
})

const onAccountReady = (formContext: IXrmFormContext) => {
  const website = formContext.getAttribute('websiteurl')
  const isOnHold = formContext.getAttribute('creditonhold')
  const showReason = () => {
    //a yes/no value is '1' or '0', and '0' is truthy
    const isNeeded = isOnHold.getValue() === '1'
    formContext.getControl('holdreason').setVisible(isNeeded)
    formContext.getAttribute('holdreason').setRequiredLevel(isNeeded ? 'required' : 'none')
  }
  showReason()
  isOnHold.addOnChange(showReason)
  website.addOnChange(() => {
    const value: string | null = website.getValue()
    website.setIsValid(!value || value.startsWith('https://'), 'Start with https://.')
  })
  formContext.data.entity.addOnSave((context: Xrm.Events.SaveEventContext) => {
    if (formContext.getAttribute('name').getValue() === 'Test') {
      context.getEventArgs().preventDefault()
      formContext.ui.setFormNotification('Give the account its real name.', 'ERROR', 'name')
      return
    }
    formContext.ui.clearFormNotification('name')
  })
}

const AccountForm = () => <Form.Xrm.Root onLoad={loadAccount} onFormReady={({ formContext }) => onAccountReady(formContext)} />

ReactDOM.render(<App><AccountForm /></App>, document.getElementById('root'))
```

It draws the ribbon with **Save**, the notifications and the tabs by itself.

- **`getValue()` returns the library's shapes, not Dataverse's:** yes/no `'1'` or `'0'`, an option set a string (`'2'`), several options `'1,2'`, a lookup `[{ id: { guid }, etn, name }]`, a date a `Date`. A script written for Dataverse that tests `if (attribute.getValue())` on a yes/no field is wrong here.
- `setValue()` does not run `addOnChange` handlers; call `fireOnChange()` after it, as in Dataverse.
- `onFormReady` runs after each load, also after `formContext.data.refresh()`, with a new `formContext`. Register the handlers there; those on the old one are gone.

## Work with it

**Buttons of your own next to the form**: keep the `formContext` in state.

```tsx
const AccountPage = () => {
  const [formContext, setFormContext] = React.useState<IXrmFormContext>()
  const release = async () => {
    formContext?.getAttribute('creditonhold').setValue(false)
    formContext?.getAttribute('creditonhold').fireOnChange()
    await formContext?.data.save()
  }
  return <>
    <DefaultButton text='Release the hold' disabled={!formContext} onClick={release} />
    <Form.Xrm.Root onLoad={loadAccount} onFormReady={parameters => setFormContext(parameters.formContext)} />
  </>
}
```

**Replace one control, or add to the ribbon**: `components` has `control`, `ribbon`, `tabs` and `notifications`, the slots of the parts in `talxis-frontend-form.md`, "Slots". `control` is asked for every control of the FormXml, so switch on `id` and draw the default for the rest.

```tsx
const CONTROL = {
  onRenderControl: (props: React.ComponentProps<typeof Form.Control.Renderer>) => props.id === 'industrycode'
    ? <ClearableOptionSet disabled={props.disabled} />
    : <Form.Control.Renderer {...props} />,
}
const IndustryForm = () => <Form.Xrm.Root onLoad={loadAccount} components={{ control: CONTROL }} />
```

`ClearableOptionSet` is in `talxis-frontend-fields.md`, "Use your own control in a form". A lookup outside a model-driven app needs the same treatment.

`Form.Xrm.Root` props: `onLoad: () => Promise<{ record, formXml }>`, `onFormReady({ formContext, api })`, `components`, `enableAutoSave`, and the events of `Form.Root`.

## What is read from the FormXml

| Element | Attributes |
|---|---|
| `tab` | `id` (else `name`), `visible`, `showlabel`, `expanded`, labels |
| `column` | `width` |
| `section` | `name`, `columns` (one digit a column: `11` is two), `visible`, `showlabel`, `celllabelposition`, `labelwidth`, labels |
| `cell` | `colspan`, `rowspan`, `visible`, `showlabel`, labels |
| `control` | `id`, `datafieldname`, `disabled` |

- Rows are not kept: cells follow one another by the section's column count. A cell without a control keeps its place.
- Labels are taken in the user's language (`App`'s `userSettings.lcid`), else 1033, else the first one.
- Not drawn: header, footer, navigation, form libraries and event handlers. Run a library's code in `onFormReady`.
- **A `datafieldname` that names no column of the record takes the page down** (*Column … does not exists.*). Add a column for each, also when you paste the XML of a real form.
- A control without `datafieldname` (a subgrid, a web resource) draws an error in its cell. Take it out of the FormXml or draw it in the `control` slot.
- At least one tab must be visible, or the form throws.

## `formContext`

| Object | Members |
|---|---|
| `formContext` | `data`, `ui`, `getAttribute(name)`, `getControl(id)` with the `id` from the FormXml |
| `data` | `entity`, `attributes`, `getIsDirty()`, `isValid()`, `save()`, `refresh()`, `addOnLoad()`, `removeOnLoad()` |
| `data.entity` | `attributes`, `getId()`, `getEntityName()`, `getEntityReference()`, `getPrimaryAttributeValue()`, `isValid()`, `save()`, `addOnSave()`, `removeOnSave()` |
| attribute | `controls`, `getName()`, `getAttributeType()`, `getValue()`, `setValue()`, `getIsDirty()`, `getRequiredLevel()`, `setRequiredLevel()`, `isValid()`, `setIsValid(isValid, message?)`, `addOnChange()`, `removeOnChange()`, `fireOnChange()`, `getSubmitMode()`, `getUserPrivilege()` |
| control | `getName()`, `getControlType()`, `getAttribute()`, `getLabel()`, `setLabel()`, `getVisible()`, `setVisible()`, `getDisabled()`, `setDisabled()` |
| `ui` | `tabs`, `controls`, `getFormType()`, `setFormNotification(message, level, id)`, `clearFormNotification(id)`, `addOnLoad()`, `removeOnLoad()` |
| tab | `sections`, `getName()`, `getLabel()`, `setLabel()`, `getVisible()`, `setVisible()`, `getDisplayState()`, `setFocus()` (opens it), `addTabStateChange()`, `removeTabStateChange()` |
| section | `controls`, `getName()`, `getLabel()`, `setLabel()`, `getVisible()`, `setVisible()` |

Different from Dataverse:

- `getFormType()` is always `2` (update).
- Handlers get `{}` as their context, except `addOnSave`.
- `addOnSave` handlers run before every save, once all fields are valid, and all at the same time. A returned promise is awaited; `preventDefault()` stops the save. One that throws is written to the console and the save goes on.
- `setRequiredLevel('none')` does not free a column whose metadata requires it.
- `save()` and `refresh()` ignore their arguments.
- These throw *not implemented*: `control.focus`, `control.addNotification`, `control.clearNotification`, `attribute.addOption`, `removeOption`, `setSubmitMode`, `tab.setDisplayState`, `ui.close`, `ui.refreshRibbon`, `ui.setFormEntityName`.
- These are empty: `ui.process`, `ui.navigation`, `ui.formSelector`, `ui.quickForms`, `ui.footerSection`.
- The text of `setFormNotification` is drawn as HTML.

## Host it in a PCF

`PcfXrmFormEntry` runs a web resource that supplies the FormXml and the data, and a second function of it as the form script. It is a helper you call from your own PCF class.

```tsx
import * as ReactDOM from 'react-dom'
import { Form, LabelsProvider, PcfApp, PcfXrmFormEntry, Spinner } from '@talxis/frontend'
import type { IPcfXrmFormEntryInputs } from '@talxis/frontend'

type FormInputs = ComponentFramework.Context<IPcfXrmFormEntryInputs>

export class RecordForm implements ComponentFramework.StandardControl<IPcfXrmFormEntryInputs, {}> {
  private _entry = new PcfXrmFormEntry<IPcfXrmFormEntryInputs>()
  private _container?: HTMLDivElement

  public init(context: FormInputs, _notifyOutputChanged: () => void, _state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
    this._container = container
    this._entry.init(context, container)
  }

  public updateView(context: FormInputs): void {
    this._entry.updateView(
      context,
      props => ReactDOM.render(<PcfApp context={props.context}>
        <LabelsProvider labels={props.labels}>
          <Form.Xrm.Root key={props.loadVersion} onLoad={props.onLoad} onFormReady={({ formContext }) => props.onFormReady(formContext)} />
        </LabelsProvider>
      </PcfApp>, props.container),
      container => ReactDOM.render(<Spinner />, container),
    )
  }

  public getOutputs() {
    return {}
  }

  public destroy(): void {
    //the entry leaves React mounted
    ReactDOM.unmountComponentAtNode(this._container!)
    this._entry.destroy()
  }
}
```

The manifest properties:

| Property | Use |
|---|---|
| `ClientApiWebResourceName` | Required: the web resource. Mind the capital R; the dataset PCFs spell it differently. |
| `ClientApiConfigFunctionName` | Required: the function that gets `{ setConfig }`, called once |
| `ClientApiFormContextFunctionName` | The function that gets `{ formContext }` after each load |
| `Height` | `100%` only adds a padding of 16 px |

The web resource:

```js
export const config = ({ setConfig }) => setConfig({
  formXml: FORM_XML,
  columns: COLUMNS,
  metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
  data: { accountid: 'a1', name: 'Contoso Ltd.' },
  onSave: async ({ updatedData, recordId }) => {
    await Xrm.WebApi.updateRecord('account', recordId, updatedData)
    return { success: true }
  },
})
```

- `formXml`, `columns` and `metadata` are required, and `data` must hold the id under `PrimaryIdAttribute`. Each call of `setConfig` loads the form again; until the first one the PCF shows what you pass as the third argument of `updateView`.
- `onSave` returns `{ success: true }` or `{ success: false, error }`; the error, or the message of what it throws, shows above the form. Without `onSave` a save is kept in memory only.
- `updatedData` holds the changed columns only. A lookup comes as its id under the column's name, so turn it into `name@odata.bind` before you send it to the Web API.
- `entityName`, `entityId` and `formId` in the config do nothing.
- The texts of the ribbon come from the resx keys `save`, `saving`, `saved`, `unsavedChanges` and `groupedNotificationsSummary`.
- The script runs through `Xrm.Utility.executeFunction`, which the page must have.

The bundle, the manifest and testing: `talxis-frontend-pcf.md`.

## `FormV2`

A second form control, still experimental, with parts found by name. Use `Form` unless your code must change labels, visibility or tabs by name before their tab was opened. It draws no ribbon, and its notifications do not show what stopped a save, so you draw both:

```tsx
import React from 'react'
import { PrimaryButton } from '@fluentui/react'
import { FormV2, NotificationMessageBar, useFormV2 } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'

const SaveBar = () => {
  const form = useFormV2()
  const [errors, setErrors] = React.useState(form.getValidationSummary())
  React.useEffect(() => form.events.addEventListener('onValidationSummaryChanged', setErrors), [form])
  return <>
    <PrimaryButton text='Save' onClick={() => form.save()} />
    <NotificationMessageBar.Root messages={errors.map(error => ({ text: error.errorMessage, level: 'ERROR' as const }))} />
  </>
}

export const AccountFormV2 = (props: { record: IRecord }) => <FormV2.Root onLoad={async () => ({ record: props.record })}>
  <SaveBar />
  <FormV2.Tabs defaultTab='general'>
    <FormV2.Tab name='general' label='General'>
      <FormV2.Column>
        <FormV2.Section name='account' label='Account'>
          <FormV2.Section.Header><FormV2.Section.Title /></FormV2.Section.Header>
          <FormV2.Section.Body layout={{ lg: 2, sm: 1 }}>
            <FormV2.Control field='name' />
            <FormV2.Control field='creditlimit' name='limit' label='Limit' />
          </FormV2.Section.Body>
        </FormV2.Section>
      </FormV2.Column>
    </FormV2.Tab>
  </FormV2.Tabs>
</FormV2.Root>
```

- `label`, `visible` and `disabled` of the parts are starting values. Change them later by name: `form.controls.get('limit').setDisabled(true)`, `form.sections.get('account').setVisible(false)`, `form.tabs.setActive('general')`.
- Outside React, take the form from `onSetup={form => …}` or `onReady`. A load that fails shows its error with *Try again*.
- `form.events`: `onAfterSave(success)`, `onDirtyStateChanged`, `onFieldValueChanged`, `onSaveFailed`.
- The hooks of `Form` (`useForm`, `useField`) do not work inside it.
