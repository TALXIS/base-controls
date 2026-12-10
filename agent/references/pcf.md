# PCF

Every control runs inside Power Apps as a PCF (Power Apps Component Framework) control. A PCF class (`index.ts`) gets a `context` and a `container` from the host; this library turns them into the `App` its controls need (`PcfRoot`), draws them in an isolated iframe away from the host page's CSS (`createPcfFrame` + `PcfEntry`), and ships finished entries for the common cases: a grid over the host's view, a list of views from JSON, and a FormXml form. Read `setup.md` first for packages and `App`.

## Imports

```ts
import {
    PcfRoot, IPcfRootProps, PcfEntry, IPcfEntryInputs, IPcfEntryParameters, createPcfFrame, IPcfFrameProps, PcfFrameHost,
    PcfDatasetBindingEntry, IPcfDatasetBindingEntryInputs, createPcfDatasetBindingFrame, PcfDatasetBindingGrid, IPcfDatasetBindingGridInputs,
    IPcfDatasetBindingGridParameters, POWER_APPS_GRID_BODY, createInlineRibbonModule, IInlineRibbonParameters, IPcfDatasetBindingConfig,
    PcfFieldBindingEntry, IPcfFieldBindingEntryInputs, createPcfFieldBindingFrame, PcfFieldBindingGrid,
    IPcfBindingEntryInputs, IPcfBindingView, IPcfBindingConfig, IPcfBindingScriptParameters,
    PcfDatasetControlGrid, createPcfDatasetControlGridModules, IPcfDatasetControlGridParameters,
    PcfXrmFormEntry, IPcfXrmFormEntryInputs, IPcfXrmFormEntryRenderProps, IFormConfig, ISaveResponse,
    App, IAppProps, PcfContextProvider, PcfHostContextProvider, createPcfContext, usePcfContext, IPcfContext, IControl, LabelsProvider,
} from '@talxis/base-controls'
```

## Which entry

| The PCF shows | Use | The class |
|---|---|---|
| Your own UI (any controls), in an iframe away from the host's CSS | `createPcfFrame(key, Content)` + `PcfEntry` | `class X extends PcfEntry<IInputs>` |
| Your own UI, drawn straight into the host's container | `PcfRoot` in your own `StandardControl` | `ReactDOM.render(<PcfRoot …>)` in `updateView` |
| The host's view (subgrid, home page) as the library's grid | `createPcfDatasetBindingFrame(key, PcfDatasetBindingGrid)` + `PcfDatasetBindingEntry` + `POWER_APPS_GRID_BODY` | `class X extends PcfDatasetBindingEntry<IInputs>` |
| Views listed in a JSON binding (FetchXML or records), with view switcher, quick find, ribbon | `createPcfFieldBindingFrame(key, PcfFieldBindingGrid)` + `PcfFieldBindingEntry` | `class X extends PcfFieldBindingEntry<IInputs>` |
| A Dataverse-style form from FormXml a script hands over | `PcfXrmFormEntry` + `Form.Xrm` | helper you call from your own `StandardControl` |
| One value (text, number, date…) bound to a column | a field control (`TextField`, `Decimal`, `DateTime`…) under `PcfRoot` | your own `StandardControl` with `getOutputs` |

Every entry is a standard control (`control-type="standard"`) that mounts with `ReactDOM.render`: bundle `react`/`react-dom` 16.8–17 and `@fluentui/react` ≤ 8.121.5 into the PCF.

## Minimal usage

A field-bound control that edits a text column with the library's `TextField`, drawn in an iframe.

`ControlManifest.Input.xml`:

```xml
<?xml version="1.0" encoding="utf-8" ?>
<manifest>
  <control namespace="Contoso" constructor="Note" version="1.0.0" display-name-key="Note" description-key="Note" control-type="standard">
    <property name="value" display-name-key="Value" of-type="SingleLine.Text" usage="bound" required="true" />
    <property name="Height" display-name-key="Height" of-type="SingleLine.Text" usage="input" required="false" />
    <resources>
      <code path="index.ts" order="1" />
      <resx path="strings/translations.1033.resx" version="1.0.0" />
      <resx path="strings/translations.1029.resx" version="1.0.0" />
    </resources>
    <feature-usage>
      <uses-feature name="Utility" required="true" />
      <uses-feature name="WebAPI" required="true" />
    </feature-usage>
  </control>
</manifest>
```

`index.ts`:

```tsx
import * as React from 'react'
import { createPcfFrame, IPcfFrameProps, PcfEntry, TextField, usePcfContext } from '@talxis/base-controls'
import { IInputs, IOutputs } from './generated/ManifestTypes'

interface INoteFrameProps extends IPcfFrameProps {
    onValueChange: (value: string | undefined) => void
}

//runs inside the iframe, under PcfRoot
const NoteField = (props: INoteFrameProps) => {
    const context = usePcfContext()
    return <TextField context={context} parameters={context.parameters} onNotifyOutputChanged={outputs => props.onValueChange(outputs.value ?? undefined)} />
}

//module level: the bundle runs again inside the frame and registers the content there
const NoteFrame = createPcfFrame<INoteFrameProps>('note', NoteField)

export class Note extends PcfEntry<IInputs, INoteFrameProps> implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private _notifyOutputChanged!: () => void
    private _value?: string

    constructor() {
        super({ frame: NoteFrame, title: 'Note' })
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        super.init(context, notifyOutputChanged, state, container)
        this._notifyOutputChanged = notifyOutputChanged
    }

    public getOutputs(): IOutputs {
        return { value: this._value }
    }

    protected getFrameProps() {
        return { onValueChange: this._onValueChange }
    }

    private _onValueChange = (value: string | undefined): void => {
        this._value = value
        this._notifyOutputChanged()
    }
}
```

`PcfEntry` already does `init`, `updateView` (renders the frame with `context`, `height`, `state`) and `destroy` (unmounts, then `context.mode.setControlState(state)`). A PCF that only shows data needs nothing but the constructor.

## API

### `PcfRoot`

`<PcfRoot context={context} state? className?>{children}</PcfRoot>` renders the layers of `App` (`setup.md`) with what the PCF was handed, and draws `children` in the host's theme:

| `App` prop or layer | From |
|---|---|
| `context` | the PCF context, through `PcfHostContextProvider`; `usePcfContext()` returns it with `formatting` added |
| `stateStore` | `new StateStore({ state })` over the dictionary `init` got; without `state`, a new in-memory store |
| `appTheme` | `context.fluentDesignLanguage.applicationTheme` when the host hands one, else the default theme (menus, dialogs, panels) |
| `labels` | `context.resources.getString(key)` for every key in `getDefinedLabelKeys()`; a key the resx lacks comes back as the key and is skipped (English stays) |
| `className` | `PcfRoot`'s `className` |
| `ThemeContext theme`, inside `App` | `createThemeBuilder({ fluentDesignLanguage: context.fluentDesignLanguage }).getTheme()`: the host's Fluent v9 tokens as a v8 theme for the controls |

`PcfRoot`, like `App`, calls Fluent's `initializeIcons()` once per window. Outside Power Apps (a plain React app, a test page) render `App` yourself; `PcfRoot` needs a PCF context.

### `PcfEntry` and `createPcfFrame`

| Name | Signature | Notes |
|---|---|---|
| `createPcfFrame(key, Content)` | `<TProps extends IPcfFrameProps>(string, ComponentType<TProps>) => PcfFrameHost<TProps>` | Call at module level; `key` unique in the bundle. Draws `Content` under `PcfRoot` in a same-origin iframe; copies the page's `window.Xrm` into the frame before its scripts run |
| `IPcfFrameProps` | `{ context, height?, state?, isUnsavedRecord? }` | What every frame content gets |
| `PcfEntry<TInputs extends IPcfEntryInputs, TProps>` | `new PcfEntry({ frame, title })` | `StandardControl` with `init`, `updateView`, `destroy`; no `getOutputs` (add it in a subclass) |
| `getFrameProps(context)` | protected, returns `Omit<TProps, keyof IPcfFrameProps>` | Override to hand the content more props, such as callbacks |
| `isUnsavedRecord(context)` | protected | True on a form whose record is not saved yet: the frame shows *Save the record to see this data.* (`pcfFrame.unsavedRecord`) instead of the content |
| `IPcfEntryInputs` | `{ Height?: StringProperty }` | `'400px'` sets the frame's height; `'100%'` fills the form section; unset follows the content's height |

Fields the subclass can read: `this.context`, `this.container`, `this.state`.

### The PCF context

| Name | Notes |
|---|---|
| `PcfHostContextProvider context` | Reuses every surface the PCF context has (`mode`, `webAPI`, `navigation`, `utils`, `resources`, `factory`, `parameters`, `userSettings`) and adds `formatting` (the host's own when it already is the library's). `PcfRoot` renders it. `App` and `PcfContextProvider` take no `context`: they build stand-ins (see `state-and-layout.md`) |
| `usePcfContext()` | `IPcfContext` = `ComponentFramework.Context & { formatting: IFormatting }`; throws outside a provider |
| `IControl<TParameters, TOutputs, TComponentProps>` | What a field control takes: `{ context: IPcfContext; parameters; state?; onNotifyOutputChanged?(outputs); onOverrideComponentProps? }`. A PCF's `context.parameters` fits `parameters` when the manifest names the bound property `value` |
| `createPcfContext({ userSettings?, xrm? })` | The stand-in context outside React |

A field control calls `onNotifyOutputChanged` only when the output differs from the input it was handed; `null` and `''` are reported as `undefined`. It sizes itself from `context.mode.allocatedHeight`/`allocatedWidth` (`-1` = unset).

### Binding entries: manifest properties

Property names are exact; the entries read them by name. `of-type` in brackets.

| Property | Entries | Type | Read as |
|---|---|---|---|
| `Height` | all | `SingleLine.Text` | Frame height, `'100%'` fills the section |
| `EntityMetadata` | both bindings | `Multiple` | JSON entity metadata laid over the provider's (`DeepPartial<Xrm.Metadata.EntityMetadata>`) |
| `Translations` | both bindings | `Multiple` | JSON `{ "<key>": { "<lcid>": "text" } }` for `{{t 'key'}}` markers |
| `ClientApiWebresourceName`, `ClientApiFunctionName` | both bindings | `SingleLine.Text` | The config script (below); the function needs the web resource |
| `EnablePagination`, `EnablePageSizeSwitcher` | both bindings | `TwoOptions` | Footer parts; on unless `false` |
| `Views` | field binding | `Multiple` | JSON `IPcfBindingView[]` |
| `DataProvider` | field binding | `Enum` `Memory` \| `FetchXml` | Provider of every view; `Memory` when unset |
| `EnableViewSwitcher`, `EnableQuickFind`, `EnableCommandBar`, `EnableEditColumns` | field binding | `TwoOptions` | Header parts; on unless `false` |
| `Dataset` | dataset binding | `<data-set>` | The host's view: its FetchXML, columns, sorting, paging, selection and commands |
| `CommandRecords` | dataset binding | `<data-set>`, optional | Same table in a view without filters, so host commands work on rows outside the host's page |
| `Columns` | dataset binding | `Multiple` | JSON array of columns (`IColumn` fields, `name` required) laid over the host's columns by `name`; new names are appended |
| `EnableEditing`, `EnableAutoSave`, `EnableSorting`, `EnableFiltering`, `EnableNavigation`, `EnableOptionSetColors`, `EnableZebra`, `EnableGrouping`, `EnableGroupedColumnsPinning`, `EnableAggregation` | dataset grid | `Enum` `true` \| `false` | Grid flags (`IPcfDatasetBindingGridInputs`); unset keeps the grid's default |
| `SelectableRows` | dataset grid | `Enum` `none` \| `single` \| `multiple` | Row selection |
| `RowHeight`, `DefaultExpandedGroupLevel` | dataset grid | `Whole.None` | |
| `GroupingType` | dataset grid | `Enum` `nested` \| `flat` | |
| `InlineRibbonButtonIds` | dataset grid | `SingleLine.Text` | Comma-separated host `commandButtonId`s drawn in each highlighted row |
| `Columns` | dataset grid | `Multiple` | JSON array of AG Grid column definitions merged by `colId`, last over every module |

A field-bound PCF also needs one `usage="bound"` property (the host requires it); the entry does not read it.

### Views, grid setup and translations

`IPcfBindingView` (the `Views` JSON): `{ id, name, group?: { id, name }, dataSource: string /*FetchXML*/ | IRawRecord[] /*Memory*/, columns?: Partial<IColumn>[] /*name required*/, data?, control?: { name: 'grid', parameters: IPcfDatasetControlGridParameters } }`.

`IPcfDatasetControlGridParameters` (a view's `control.parameters`, read when the view opens): `licenseKey`, `rowHeight`, `enableEditing`, `enableAutoSave`, `enableSorting` (on unless `false`), `enableFiltering` (on unless `false`), `cellSelection` (on unless `false`), `clipboard` (on unless `false`), `grouping` (`{}` turns it on), `aggregation` (`{}` turns it on), `enableZebra`, `enableNavigation`, `enableOptionSetColors`, `selectableRows`, `colDefs`. The dataset grid adds `inlineRibbon: { commandButtonIds, columnName? }`, drawn by `createInlineRibbonModule({ commandButtonIds, columnName?, getRecordCommands })`. `createPcfDatasetControlGridModules(parameters)` builds the module list; `PcfDatasetControlGrid` draws a `Grid.ServerSide` keyed by view.

Strings in views, columns and `EntityMetadata` may hold:
- `{{t 'key'}}` or `{{t 'key' name: 'value'}}`: the `Translations` text for the user's LCID, else 1033, else the first; a missing key warns once and shows the key.
- `{{ field }}` (Liquid) in `Columns`/`EntityMetadata` overrides: the provider's loaded value at the same place, e.g. `{ "name": "revenue", "displayName": "{{ displayName }} (CZK)" }`.

### The config script

When `ClientApiFunctionName` is set, every mount calls `Xrm.Utility.executeFunction(ClientApiWebresourceName, ClientApiFunctionName, [parameters])` and waits until the function calls `setConfig`. `parameters`: `IPcfBindingScriptParameters { datasetControl, controlId?, config, setConfig }`. `config` is `IPcfBindingConfig { views, metadata }` (field binding) or `IPcfDatasetBindingConfig { view: { id, name, columns, control, data }, metadata }` (dataset binding; `id` and `name` stay the host's). On the first mount it is what the bindings say; later it is the config last set, with markers untranslated. `datasetControl` is the runtime being mounted, before it has a provider: add hooks to its parts straight away, such as `datasetControl.ribbon.hooks.commands.add(…)` (`dataset-control.md`).

### `PcfXrmFormEntry`

A helper, not a `StandardControl`: call `init(context, container)`, `updateView(context, onRenderForm, onRenderLoading?)`, `destroy()` from yours.

| Input (`IPcfXrmFormEntryInputs`) | Notes |
|---|---|
| `ClientApiWebResourceName` (capital R) | Required |
| `ClientApiConfigFunctionName` | Required; called once in `init` with `{ setConfig }` |
| `ClientApiFormContextFunctionName` | Optional; called with `{ formContext }` after every form load |
| `Height` | `'100%'` pads the container 16px |

`setConfig(config: IFormConfig)`: `{ formXml, columns: IColumn[], metadata: { PrimaryIdAttribute, PrimaryNameAttribute }, data?, entityName?, entityId?, formId?, onSave?({ updatedData /*changed columns only*/, recordId }) => Promise<ISaveResponse> }`; `formXml`, `columns` and `metadata` are required (throws). Each call re-renders with a new `loadVersion`. `onRenderForm` gets `IPcfXrmFormEntryRenderProps { container, context, onLoad, loadVersion, labels, theme, onFormReady(formContext) }`; until the first `setConfig` it calls `onRenderLoading(container)`.

## Recipes

**To draw straight into the host's container (no iframe):**
```tsx
import * as React from 'react'
import * as ReactDOM from 'react-dom'
import { PcfRoot } from '@talxis/base-controls'
import { IInputs, IOutputs } from './generated/ManifestTypes'
import { DealsPage } from './DealsPage'

export class Deals implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private _container!: HTMLDivElement
    private _context!: ComponentFramework.Context<IInputs>
    private _state: ComponentFramework.Dictionary = {}

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        this._container = container
        //Power Apps hands back what destroy saved, for this session
        this._state = state ?? {}
        context.mode.trackContainerResize(true)
    }

    public updateView(context: ComponentFramework.Context<IInputs>): void {
        this._context = context
        ReactDOM.render(<PcfRoot context={context} state={this._state}><DealsPage /></PcfRoot>, this._container)
    }

    public getOutputs(): IOutputs {
        return {}
    }

    public destroy(): void {
        //controls write their state as they unmount
        ReactDOM.unmountComponentAtNode(this._container)
        this._context.mode.setControlState(this._state)
    }
}
```
Inside `DealsPage`, a list remembers its view, sort and columns with a `stateKey` (`state-and-layout.md`). The host page's global CSS reaches this tree; use `createPcfFrame` when it breaks the look.

**To show any app of yours in an iframe:**
```tsx
const Frame = createPcfFrame('deals', (props: IPcfFrameProps) => <DealsApp height={props.height} />)

export class Deals extends PcfEntry<IInputs> {
    constructor() {
        super({ frame: Frame, title: 'Deals' })
    }
}
```

**To ship the grid over the host's view (subgrid or home page):**
```tsx
import { createPcfDatasetBindingFrame, IPcfDatasetBindingEntryInputs, IPcfDatasetBindingGridInputs, PcfDatasetBindingEntry, PcfDatasetBindingGrid, POWER_APPS_GRID_BODY } from '@talxis/base-controls'

const Frame = createPcfDatasetBindingFrame('grid', PcfDatasetBindingGrid)

//the manifest declares these property names
type IInputs = IPcfDatasetBindingEntryInputs & IPcfDatasetBindingGridInputs

export class Grid extends PcfDatasetBindingEntry<IInputs> {
    constructor() {
        super({ frame: Frame, body: POWER_APPS_GRID_BODY })
    }
}
```
The host keeps drawing its own view switcher, search, column editing and command bar; the PCF draws the grid and the footer and follows the host's query. `POWER_APPS_GRID_BODY` turns `enableAutoSave` on (the host has no Save for it); the host's commands take at most 1,000 selected records.

**To ship views from JSON with their own header:**
```tsx
import { createPcfFieldBindingFrame, IPcfFieldBindingEntryInputs, PcfFieldBindingEntry, PcfFieldBindingGrid } from '@talxis/base-controls'

const Frame = createPcfFieldBindingFrame('views', PcfFieldBindingGrid)

export class Views extends PcfFieldBindingEntry<IPcfFieldBindingEntryInputs> {
    constructor() {
        super({ frame: Frame })
    }
}
```
`Views` binding:
```json
[{ "id": "open", "name": "{{t 'deals.open'}}",
   "dataSource": "<fetch><entity name='opportunity'><attribute name='name' /><attribute name='estimatedvalue' /><filter><condition attribute='statecode' operator='eq' value='0' /></filter></entity></fetch>",
   "columns": [{ "name": "estimatedvalue", "displayName": "{{ displayName }} (CZK)" }],
   "control": { "name": "grid", "parameters": { "enableEditing": true, "selectableRows": "multiple", "grouping": {} } } }]
```
`Translations` binding: `{ "deals.open": { "1033": "Open deals", "1029": "Otevřené obchody" } }`.

**To change the views from a script before they load** (web resource named in `ClientApiWebresourceName`, function in `ClientApiFunctionName`):
```ts
export const configureDeals = (parameters: IPcfBindingScriptParameters<IPcfBindingConfig>) => {
    parameters.setConfig({
        ...parameters.config,
        views: parameters.config.views?.map(view => ({ ...view, control: { name: 'grid', parameters: { ...view.control?.parameters, enableEditing: true } } })),
    })
}
```

**To host a FormXml form:**
```tsx
import * as React from 'react'
import * as ReactDOM from 'react-dom'
import { Spinner } from '@fluentui/react'
import { Form, IPcfXrmFormEntryInputs, LabelsProvider, PcfRoot, PcfXrmFormEntry } from '@talxis/base-controls'

export class RecordForm implements ComponentFramework.StandardControl<IPcfXrmFormEntryInputs, {}> {
    private _entry = new PcfXrmFormEntry<IPcfXrmFormEntryInputs>()

    public init(context: ComponentFramework.Context<IPcfXrmFormEntryInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        this._entry.init(context, container)
    }

    public updateView(context: ComponentFramework.Context<IPcfXrmFormEntryInputs>): void {
        this._entry.updateView(context, props => ReactDOM.render(<PcfRoot context={props.context}><LabelsProvider labels={props.labels}>
            <Form.Xrm.Root key={props.loadVersion} onLoad={props.onLoad} onFormReady={({ formContext }) => props.onFormReady(formContext)} />
        </LabelsProvider></PcfRoot>, props.container), container => ReactDOM.render(<Spinner />, container))
    }

    public getOutputs() {
        return {}
    }

    public destroy(): void {
        this._entry.destroy()
    }
}
```
The config function, in the web resource: `export const config = ({ setConfig }) => setConfig({ formXml, columns, metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name' }, data, onSave: async ({ updatedData, recordId }) => ({ success: true }) })`.

**To translate the controls through resx:** list one `<resx path="strings/translations.<lcid>.resx" />` per language in the manifest, create the files, then fill them after each build with `npx base-controls-labels-resx --bundle out/controls/<Control>/bundle.js strings` (`localization.md`, "Resx tool"). `PcfRoot` reads them back. Every key and its English text is in `localization.md`, "Every label key".

**To follow the host's theme:** nothing to do under `PcfRoot`: it builds the controls' theme from `context.fluentDesignLanguage`. Outside it, `createThemeBuilder({ fluentDesignLanguage: context.fluentDesignLanguage }).getTheme()` (`theming.md`).

**To call Dataverse from inside the frame:** use `window.Xrm` (copied from the page) or `usePcfContext().webAPI`; a `FetchXmlDataProvider` built inside the frame uses them.

## Pitfalls

- **The frame throws *The frame has no script to load; pass `scripts`.*** `createPcfFrame` reloads the script the bundle ran from (`document.currentScript.src` when the module loaded). When the bundle was not loaded from a `<script src>`, build the frame with `createIsolatedComponent(key, Content, { scripts, prepareWindow })` and draw `PcfRoot` in `Content` yourself.
- **Module-level code runs twice**: once on the page and once in each frame. Keep it to declarations; `createPcfFrame` keys must be unique in the bundle.
- **A provider made on the page does not work in the frame.** The frame runs its own copy of the libraries; create providers, records and anything checked with `instanceof` inside the frame content.
- **`PcfEntry` has no `getOutputs`.** Add it in the subclass, keep `notifyOutputChanged` from `init`, and hand the content a callback through `getFrameProps`.
- **A field control reports nothing.** It writes only a value that differs from its input, on blur for text, number, date and duration fields.
- **State lost on reopen.** Keep the `state` dictionary from `init`, unmount React first, then `context.mode.setControlState(state)` in `destroy`; `PcfEntry` does this. Power Apps keeps it for the session only.
- **Strings stay English.** The resx files must exist and be listed in the manifest; the resx tool skips missing files and writes only keys found in the bundle.
- **Two spellings of the web resource property**: the binding entries read `ClientApiWebresourceName`, `PcfXrmFormEntry` reads `ClientApiWebResourceName`. Name the manifest property to match the entry.
- **`Xrm.Utility.executeFunction` is not in the documented Dataverse client API.** The config scripts (both bindings and `PcfXrmFormEntry`) need a host that provides it.
- **`ClientApiFunctionName` without `ClientApiWebresourceName`** throws *The "ClientApiWebresourceName" parameter is required…*; a script that never calls `setConfig` leaves the control loading.
- **Field binding with `DataProvider` `Memory`**: `EntityMetadata` must hold at least `PrimaryIdAttribute`, and each view's `dataSource` is the records array.
- **`PcfXrmFormEntry` labels** come from plain resx keys `save`, `saving`, `saved`, `unsavedChanges`, `groupedNotificationsSummary`, not the label keys, and its `theme` is the default theme, not the host's.
- **The dataset grid shows "Save the record to see this data."** on a new record's form until the record is saved; a home page always draws.
- **Stand-in `Xrm`.** In a frame without a page `Xrm` (a test harness), the first `App` or `PcfContextProvider` installs one whose Web API and navigation throw.
- **React 18 `createRoot`** is outside the peer range; use `ReactDOM.render`.
