# PCF

Every control runs inside Power Apps as a PCF (Power Apps Component Framework) control. A PCF class (`index.ts`) gets a `context` and a `container` from the host; this library turns them into the `App` its controls need (`PcfApp`), renders your React content from one base entry, in place or in an isolated iframe away from the host page's CSS (`PcfReactEntry`, `createPcfFrame`), and ships finished entries for the common cases: a grid over the host's view, a list of views from JSON, and a FormXml form. Read `setup.md` first for packages and `App`. To set up or script the finished Grid, VirtualDataset and Portal View PCFs without building one, read `dataset-pcf.md`.

## Imports

```ts
import {
    PcfApp, IPcfAppProps, PcfReactEntry, IPcfReactEntryInputs, IPcfReactEntryParameters, IPcfReactEntryProps, PcfUnavailable, createPcfFrame, PcfFrameHost, isNewForm, getPcfHeight,
    PcfBoundDatasetEntry, IPcfBoundDatasetEntryInputs, createPcfBoundDatasetFrame, PcfBoundDatasetGrid, PcfBoundDatasetLayout, IPcfBoundDatasetControlRenderProps, PcfDatasetFooter, IPcfBoundDatasetGridInputs, IPcfBoundDatasetHost, IPcfBoundDatasetEntry, isPcfBoundDatasetEntry, getPcfBoundDatasetHost, PcfBoundDatasetPlatform,
    IPcfBoundDatasetGridParameters, getPcfBoundDatasetGridParameters, createInlineRibbonModule, IInlineRibbonParameters, IPcfBoundDatasetConfig,
    PcfVirtualDatasetEntry, IPcfVirtualDatasetEntryInputs, IPcfVirtualDatasetEntryParameters, PcfVirtualDatasetControl, PcfVirtualDatasetLayout, IPcfVirtualDatasetControlRenderProps, createPcfVirtualDatasetFrame,
    createPcfHarnessMock, createPcfVirtualDatasetMock, IPcfReactEntryMock,
    IPcfDatasetEntryInputs, IPcfDatasetView, IPcfVirtualDatasetConfig, IPcfDatasetScriptParameters,
    PcfDatasetGrid, createPcfDatasetGridModules, IPcfDatasetGridParameters,
    PcfXrmFormEntry, IPcfXrmFormEntryInputs, IPcfXrmFormEntryRenderProps, IFormConfig, ISaveResponse,
    App, IAppProps, PcfContextProvider, PcfHostContextProvider, createPcfContext, usePcfContext, IPcfContext, IControl, LabelsProvider,
} from '@talxis/base-controls'
```

## Which entry

Which entry for which PCF, and what every entry needs in its bundle: `levels/pcf.md`.

## Minimal usage

A field-bound control that edits a text column with the library's `TextField`.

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
import { IPcfReactEntryProps, PcfReactEntry, TextField, usePcfContext } from '@talxis/base-controls'
import { IInputs, IOutputs } from './generated/ManifestTypes'

const NoteField = (props: IPcfReactEntryProps<IInputs, IOutputs>) => {
    //the host's context with the library's formatting, which a field control needs
    const context = usePcfContext()
    return <TextField context={context} parameters={props.context.parameters} onNotifyOutputChanged={outputs => props.onNotifyOutputChanged({ value: outputs.value ?? undefined })} />
}

export class Note extends PcfReactEntry<IInputs, IOutputs> {
    constructor() {
        //runs under PcfApp, which PcfReactEntry renders around it
        super({ onRender: props => <NoteField {...props} /> })
    }
}
```

`PcfReactEntry` does `init`, `updateView` (renders `onRender` under `PcfApp` with `context`, `height`, `state`, `onNotifyOutputChanged`), `getOutputs` (the last outputs the content reported) and `destroy` (unmounts, then `context.mode.setControlState(state)`).

## API

### `PcfApp`

`<PcfApp context={context} state? components?>{children}</PcfApp>` (`IPcfAppProps`) renders the layers of `App` (`setup.md`) with what the PCF was handed, and draws `children` in the host's theme:

| `App` prop or layer | From |
|---|---|
| `context` | the PCF context, through `PcfHostContextProvider`; `usePcfContext()` returns it with `formatting` added |
| `stateStore` | `new StateStore({ state })` over the dictionary `init` got; without `state`, a new in-memory store |
| `appTheme` | `context.fluentDesignLanguage.applicationTheme` when the host hands one, as the Portal does, else the same as `theme`, as in Power Apps (menus, dialogs, panels) |
| `labels` | `context.resources.getString(key)` for every key in `getDefinedLabelKeys()`; a key the resx lacks comes back as the key and is skipped (English stays) |
| `ThemeContext theme`, inside `App` | `createThemeBuilder({ fluentDesignLanguage: context.fluentDesignLanguage }).getTheme()`: the host's Fluent v9 tokens as a v8 theme for the controls |

`PcfApp` draws no element: `children` render straight into the container. Wrap them in a `ThemeProvider` for a box painted in the theme.

What `children` throw while rendering shows as an `ErrorMessageBar` with *Details* (the PCF error dialog) and *Try again*, which mounts them anew; `components.error` (`Partial<IErrorMessageBarComponents>`) goes to that bar.

`PcfApp`, like `App`, calls Fluent's `initializeIcons()` once per window. Outside Power Apps (a plain React app, a test page) render `App` yourself; `PcfApp` needs a PCF context.

### `PcfReactEntry` and `createPcfFrame`

| Name | Signature | Notes |
|---|---|---|
| `PcfReactEntry<TInputs, TOutputs>` | `new PcfReactEntry({ onRender \| onRenderFrame, isUnavailable?, getHeight?, components?, mock? })` | `StandardControl` with `init`, `updateView`, `getOutputs`, `destroy`, changed only through these parameters. `onRender(props)` returns the element drawn in place under `PcfApp`; `onRenderFrame(props)` draws the `createPcfFrame` component and gets `components` and `frame: { height }` to spread on it. The dataset entries wrap one instead of extending it |
| `IPcfReactEntryProps<TInputs, TOutputs>` | `{ context, height?, state?, onNotifyOutputChanged(outputs) }` | What every content gets; `context` is the host's, typed by the entry's `TInputs`, so `onRender` reads its inputs without a cast. A field control takes `usePcfContext()` instead, which adds `formatting`. `onNotifyOutputChanged` stores the outputs for `getOutputs` and tells the host |
| `isUnavailable(context)` | `=> boolean` | While it returns `true`, `PcfUnavailable` (*Save the record to see this data.*, `pcfReactEntry.unavailable`) is drawn instead of the content, and no frame loads |
| `components` | `IPcfReactEntryComponents { error?, unavailable? }` | `error`: the slots of the `ErrorMessageBar` that draws what the content throws, in place and inside the frame; `unavailable`: the slots of the `NotificationMessageBar` that draws the message |
| `mock` | `IPcfReactEntryMock { onInit?, onUpdateView? }` | Stands in for the host; `createPcfHarnessMock` does nothing on a page that has `Xrm` |
| `isNewForm(context)` | `=> boolean` | True on a record form whose record is not saved yet; the virtual entry and the bound one in Power Apps use it unless given their own `isUnavailable` |
| `getHeight(context)` | `=> string \| undefined` | The content's height; `getPcfHeight(context)`, the `Height` input, when not given. `PcfBoundDatasetEntry` falls back to `'100%'` on a Power Apps home page |
| `IPcfReactEntryInputs` | `{ Height?: StringProperty }` | Optional. `'400px'` sets the content's height; `'100%'` fills the form section; unset follows the content's height |
| `createPcfFrame(key, Content)` | `<TProps extends IPcfReactEntryProps>(string, ComponentType<TProps>) => PcfFrameHost<TProps>` | Call at module level; `key` unique in the bundle. Draws `Content` under `PcfApp` in a same-origin iframe; copies the page's `window.Xrm`, and in the Portal `window.TALXIS.Portal`, into the frame before its scripts run |

### The PCF context

| Name | Notes |
|---|---|
| `PcfHostContextProvider context` | Reuses every surface the PCF context has (`mode`, `webAPI`, `navigation`, `utils`, `resources`, `factory`, `parameters`, `userSettings`) and adds `formatting` (the host's own when it already is the library's). `PcfApp` renders it. `App` and `PcfContextProvider` take no `context`: they build stand-ins (see `state-and-layout.md`) |
| `usePcfContext()` | `IPcfContext` = `ComponentFramework.Context & { formatting: IFormatting }`; throws outside a provider |
| `IControl<TParameters, TOutputs, TComponentProps>` | What a field control takes: `{ context: IPcfContext; parameters; state?; onNotifyOutputChanged?(outputs); onOverrideComponentProps? }`. A PCF's `context.parameters` fits `parameters` when the manifest names the bound property `value` |
| `createPcfContext({ userSettings?, xrm? })` | The stand-in context outside React |

A field control calls `onNotifyOutputChanged` only when the output differs from the input it was handed; `null` and `''` are reported as `undefined`. It sizes itself from `context.mode.allocatedHeight`/`allocatedWidth` (`-1` = unset).

### Dataset entries: manifest properties

Property names are exact; the entries read them by name. `of-type` in brackets.

| Property | Entries | Type | Read as |
|---|---|---|---|
| `Height` | all | `SingleLine.Text` | Any CSS height on the entry's container, in place or in the frame, and `props.height` for the content. `'100%'` fills a box that has a height of its own, such as a tab with *Expand to full tab*. Unset, the content sets the height: a dataset grid grows with its rows up to 15, then scrolls. A bound PCF on a Power Apps home page fills the page when unset; in the Portal the host applies it around its own header and footer. `getHeight` on `PcfReactEntry` replaces the rule |
| `EntityMetadata` | both dataset entries | `Multiple` | JSON entity metadata laid over the provider's (`DeepPartial<Xrm.Metadata.EntityMetadata>`) |
| `Translations` | both dataset entries | `Multiple` | JSON `{ "<key>": { "<lcid>": "text" } }` for `{{t 'key'}}` markers |
| `ClientApiWebresourceName`, `ClientApiFunctionName` | both dataset entries | `SingleLine.Text` | The config script (below); the function needs the web resource |
| `Views` | virtual | `Multiple` | JSON `IPcfDatasetView[]` |
| `DataProvider` | virtual | `Enum` `Memory` \| `FetchXml` | Provider of every view; `Memory` when unset. Declare it: `IPcfVirtualDatasetEntryInputs` requires it |
| `EnableEditColumns` | bound | `Enum` `true` \| `false` | The view's starting `parameters.enableEditColumns`; off when unset. For subgrids: a home page in Power Apps has its own column editor. The entry reads these four in Power Apps; the Portal reads its own bindings of the same names |
| `EnablePagination`, `EnablePageSizeSwitcher`, `EnableRecordCount` | bound | `Enum` `true` \| `false` | The view's starting `parameters` for the footer; on unless `false` |
| `Dataset` | bound | `<data-set>` | The host's view: its FetchXML, columns, sorting, paging, selection and commands. Name it `Dataset`: `IPcfBoundDatasetEntryInputs` requires it. Its `cds-data-set-options` (`displayCommandBar`, `displayViewSelector`, `displayQuickFind`) say whether the host draws its command bar, view switcher and search |
| `CommandRecords` | bound | `<data-set>`, optional | Same table in a view without filters, so host commands work on rows outside the host's page: grouping, selecting all, row buttons |
| `Columns` | bound | `Multiple` | JSON array of columns (`IColumn` fields, `name` required) laid over the host's columns by `name`; new names are appended |
| `EnableEditing`, `EnableAutoSave`, `EnableSorting`, `EnableFiltering`, `EnableNavigation`, `EnableOptionSetColors`, `EnableZebra`, `EnableGrouping`, `EnableGroupedColumnsPinning`, `EnableAggregation`, `EnableCellRangeSelection`, `EnableClipboard`, `EnableFillHandle` | bound grid | `Enum` `true` \| `false` | Grid flags (`IPcfBoundDatasetGridInputs`); unset keeps the grid's default. `EnableFillHandle` turns cell range selection on too; the handle shows only with `EnableEditing` |
| `SelectableRows` | bound grid | `Enum` `none` \| `single` \| `multiple` | Row selection; `multiple` when unset |
| `RowHeight`, `DefaultExpandedGroupLevel` | bound grid | `Whole.None` | `rowHeight` (`42` when unset), `grouping.defaultExpandedLevel` (`-1`, all closed) |
| `GroupingType` | bound grid | `Enum` `nested` \| `flat` | The view's `grouping.type`, read by the entry; `nested` when unset |
| `LicenseKey` | bound grid | `Multiple` | AG Grid Enterprise key; a virtual PCF sets `licenseKey` in a view's `control.parameters` |
| `InlineRibbonButtonIds` | bound grid | `SingleLine.Text` | Comma-separated host `commandButtonId`s drawn in each highlighted row |
| `GridColumns` | bound grid | `Multiple` | JSON array of AG Grid column definitions merged by `colId`, last over every module |

A `PcfVirtualDatasetEntry` PCF also needs one `usage="bound"` property (the host requires it); the entry does not read it.

`PcfBoundDatasetEntry` reads `Dataset`, `CommandRecords`, `Columns`, `GroupingType`, the four view flags and the shared bindings itself. The other *bound grid* rows (`IPcfBoundDatasetGridInputs`) reach the grid only through `getPcfBoundDatasetGridParameters(context.parameters)` in `onConfigureControl`; without it they are declared and never read. Its result leaves out every binding the maker left empty, except `grouping` and `aggregation`, which always come back.

Power Apps fills in a property's `default-value` and an `Enum`'s `default="true"` value; the Portal does not, and the entries treat an empty property as unset. Give each property the default that matches its unset behaviour, so the maker sees what happens. A JSON property is `Multiple`, a flag an `Enum` of `true` and `false`, a number `Whole.None`.

A bound PCF, inside `<control>` beside the `<resources>` and `<feature-usage>` of Minimal usage (the dataset entries need `Utility` and `WebAPI`); declare each further row of the table the same way:

```xml
<data-set name="Dataset" display-name-key="Records" cds-data-set-options="displayCommandBar:true;displayViewSelector:true;displayQuickFind:true" />
<data-set name="CommandRecords" display-name-key="Command records" />
<property name="Height" display-name-key="Height" of-type="SingleLine.Text" usage="input" required="false" />
<property name="Columns" display-name-key="Columns" of-type="Multiple" usage="input" required="false" />
<property name="EnableEditing" display-name-key="Enable editing" of-type="Enum" usage="input">
  <value name="Yes" display-name-key="Yes">true</value>
  <value name="No" display-name-key="No" default="true">false</value>
</property>
<property name="InlineRibbonButtonIds" display-name-key="Row commands" of-type="SingleLine.Text" usage="input" required="false" />
<property name="ClientApiWebresourceName" display-name-key="Script web resource" of-type="SingleLine.Text" usage="input" required="false" />
<property name="ClientApiFunctionName" display-name-key="Script function" of-type="SingleLine.Text" usage="input" required="false" />
```

A virtual PCF:

```xml
<property name="bindingField" display-name-key="Binding field" of-type="SingleLine.Text" usage="bound" required="true" />
<property name="DataProvider" display-name-key="Data provider" of-type="Enum" usage="input" required="true">
  <value name="Memory" display-name-key="Memory" default="true">Memory</value>
  <value name="FetchXml" display-name-key="FetchXml">FetchXml</value>
</property>
<property name="Views" display-name-key="Views" of-type="Multiple" usage="input" required="false" />
<property name="EntityMetadata" display-name-key="Entity metadata" of-type="Multiple" usage="input" required="false" />
<property name="Translations" display-name-key="Translations" of-type="Multiple" usage="input" required="false" />
<property name="Height" display-name-key="Height" of-type="SingleLine.Text" usage="input" required="false" />
```

`npm run build` generates `IInputs` from the manifest. Without the `Dataset` data-set or the `DataProvider` enum, `extends PcfBoundDatasetEntry<IInputs>` or `PcfVirtualDatasetEntry<IInputs>` fails the typecheck; a misspelt optional property is never read and nothing says so.

### Views, grid setup and translations

`IPcfDatasetView` (the `Views` JSON): `{ id, name, group?: { id, name }, dataSource: string /*FetchXML*/ | IRawRecord[] /*Memory*/, columns?: Partial<IColumn>[] /*name required*/, grouping?: { type: 'nested' | 'flat' }, data?, control?: { name?: string, parameters?: IPcfDatasetGridParameters }, parameters?: IDatasetControlViewParameters }`. `parameters` picks the parts drawn around the records while the view is open (`enableViewSwitcher`, `enableQuickFind`, `enableCommandBar`, `enableEditColumns`, `enablePagination`, `enablePageSizeSwitcher`, `enableRecordCount`), laid over the PCF's defaults: `enableViewSwitcher` and `enableEditColumns` are off when unset, the rest on. `PcfBoundDatasetEntry` in Power Apps draws only `enableEditColumns` and the three footer parts; Edit columns is turned on by the `EnableEditColumns` property or a script (`config.view.parameters.enableEditColumns = true`), and the user's columns stay for the session while the host's query is the same. Sorting or filtering by a related entity added there is not passed to the host. With the first four off no header is drawn. The last three are independent: moving between pages (`Pagination`), changing the page size (`PageSizeSwitcher` with `enablePageSizeChange`), seeing the total (`enableRecordCount`); the record range shows as plain text when only the total is on, and with all three off no footer is drawn; a script may change it like `control`, and a user view saves it with its columns. A bound PCF's view gets its starting `parameters` from the host: the `EnablePagination`/`EnablePageSizeSwitcher`/`EnableRecordCount` bindings in Power Apps, the subgrid's bindings and `cds-data-set-options` in the Portal, whose header and footer follow it.

`IPcfDatasetGridParameters` (a view's `control.parameters`, read when the view opens): `licenseKey`, `rowHeight`, `enableEditing`, `enableAutoSave` (on unless `false`, matters only with `enableEditing`), `enableSorting` (on unless `false`), `enableFiltering` (on unless `false`), `cellRangeSelection` (`{}` turns it on; `{ handle: { mode: 'fill' } }` adds the fill handle), `clipboard` (`{}` turns it on), `grouping` and `aggregation` (`{}` lets the user group and total, `{ enableUserGrouping: false }` / `{ enableUserAggregation: false }` adds the module without its menu; left out, only what the view's columns set is drawn; `grouping.maxSelectionGroupLoads` is 50 when unset, so selecting more than 50 unopened groups is refused), `enableZebra`, `enableNavigation`, `enableOptionSetColors`, `selectableRows` (`multiple` when unset), `colDefs`. The dataset grid adds `inlineRibbon: { commandButtonIds, columnName? }`, drawn by `createInlineRibbonModule({ commandButtonIds, columnName?, getRecordCommands })`. `createPcfDatasetGridModules(parameters, columns)` builds the module list from them and the provider's columns: grouping and totals are added when their object is there or a column is grouped or totalled; `PcfDatasetGrid` draws a `Grid.ServerSide` keyed by view, with `stateKey='grid'`, and takes `modules?: IGridModule[]` in place of that list. `PcfBoundDatasetGrid` is `PcfDatasetGrid` with the inline ribbon added.

Strings in views, columns and `EntityMetadata` may hold:
- `{{t 'key'}}` or `{{t 'key' name: 'value'}}`: the `Translations` text for the user's LCID, else 1033, else the first; a missing key warns once and shows the key.
- `{{ field }}` (Liquid) in `Columns`/`EntityMetadata` overrides: the provider's loaded value at the same place, e.g. `{ "name": "revenue", "displayName": "{{ displayName }} (CZK)" }`.

### The config script

When `ClientApiFunctionName` is set, every mount calls `Xrm.Utility.executeFunction(ClientApiWebresourceName, ClientApiFunctionName, [parameters])` and waits until the function calls `setConfig`. `parameters`: `IPcfDatasetScriptParameters { datasetControl, controlId?, config, setConfig }`. `config` is `IPcfVirtualDatasetConfig { views, metadata }` (`PcfVirtualDatasetEntry`) or `IPcfBoundDatasetConfig { view: { id, name, columns, grouping, control, data, parameters }, metadata }` (`PcfBoundDatasetEntry`; `id` and `name` stay the host's). On the first mount it is what the bindings say; later it is the config last set, with markers untranslated. `datasetControl` is the runtime being mounted, before it has a provider: add hooks to its parts straight away, such as `datasetControl.ribbon.hooks.commands.add(…)`. What a script can do, with recipes: `dataset-pcf.md`.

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
import { PcfApp } from '@talxis/base-controls'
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
        ReactDOM.render(<PcfApp context={context} state={this._state}><DealsPage /></PcfApp>, this._container)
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
//typed by the entry's inputs, or the frame does not fit the entry
const Frame = createPcfFrame('deals', (props: IPcfReactEntryProps<IInputs>) => <DealsApp height={props.height} />)

export class Deals extends PcfReactEntry<IInputs> {
    constructor() {
        super({ onRenderFrame: props => <Frame {...props} frame={{ ...props.frame, title: 'Deals' }} /> })
    }
}
```

**To ship the grid over the host's view (subgrid or home page):**
```tsx
import { createPcfBoundDatasetFrame, getPcfBoundDatasetGridParameters, IPcfBoundDatasetEntryInputs, IPcfBoundDatasetGridInputs, PcfBoundDatasetEntry, PcfBoundDatasetGrid, PcfBoundDatasetLayout } from '@talxis/base-controls'

const Frame = createPcfBoundDatasetFrame('grid', props => <PcfBoundDatasetLayout {...props}><PcfBoundDatasetGrid {...props} /></PcfBoundDatasetLayout>)

//the manifest declares these property names
type IInputs = IPcfBoundDatasetEntryInputs & IPcfBoundDatasetGridInputs

export class Grid extends PcfBoundDatasetEntry<IInputs> {
    constructor() {
        super({
            frame: { component: Frame },
            //the grid's parameters from its bindings
            onConfigureControl: context => ({ parameters: { ...getPcfBoundDatasetGridParameters(context.parameters) } }),
        })
    }
}
```
The host keeps drawing its own view switcher, search, column editing and command bar; the PCF draws the grid and the footer and follows the host's query. `onConfigureControl` returns the view's `control` (`{ name?, parameters }`) before the client API script changes it; it may be `async`, and runs once per view; the host's commands take at most 1,000 selected records.

The same PCF runs in Power Apps and the Portal. Pass `onRender: props => <PcfBoundDatasetLayout {...props}><PcfBoundDatasetGrid {...props} /></PcfBoundDatasetLayout>` instead of `frame` to draw in place. `onRender(props)` draws everything under the dataset control, `props.parameters` being the open view's; `PcfBoundDatasetLayout` draws edit columns, notifications and the footer in Power Apps, and the footer in the Portal, which draws its own header; `PcfDatasetFooter({ parameters })` is that footer, for a custom `onRender`. A custom `onRender` is drawn as written in both. A host with its own dataset control, such as the Portal, sets `datasetHost: IPcfBoundDatasetHost` (`{ datasetControl, getRecordCommands }`) on the PCF's context; `getPcfBoundDatasetHost(context)` reads it. Before a view opens, the host calls the entry's `loadView(context, hostView)` (`IPcfBoundDatasetEntry`, checked with `isPcfBoundDatasetEntry`), which runs the client API script from `onConfigureControl` exactly as in Power Apps; the host opens the view it returns. In `init` the entry picks its platform (`PcfBoundDatasetPlatform`): `PortalDatasetPlatform` with a host, `PowerAppsDatasetPlatform` (the bridge) without. The platform gives the entry its default height and `isUnavailable`, and goes to the content itself as `platform`, told apart by `kind`; `PcfBoundDatasetControl`, in the frame or in place, draws `onRender` on `platform.host.datasetControl` in the Portal or on `PowerAppsDatasetControl`, which reads the view, the host's query key and the commands from its platform. The host applies the `Height` input around its own header and footer, and the PCF shrinks to the space they leave.

`onSetup: datasetControl => …` is called on every mount before the control loads, so it has no provider or view yet. It goes where the control is drawn: to the frame function, or to the entry beside `onRender`. A React component, such as a cell renderer, has to come from the frame file: the page has its own copy of React, so one from `index.ts` fails with "Invalid hook call".
```tsx
//addRenderers sets column.cellRenderer through grid.columns.hooks.definitions
const Frame = createPcfBoundDatasetFrame('grid', props => <PcfBoundDatasetLayout {...props}><PcfBoundDatasetGrid {...props} /></PcfBoundDatasetLayout>, {
    onSetup: datasetControl => datasetControl.controls.observe('grid', addRenderers),
})
```
`createPcfVirtualDatasetFrame` takes the same third argument. It is never called with a host's own dataset control.

**To ship views from JSON with their own header:**
```tsx
import { IPcfVirtualDatasetEntryInputs, PcfVirtualDatasetEntry, PcfVirtualDatasetLayout, PcfDatasetGrid } from '@talxis/base-controls'

export class Views extends PcfVirtualDatasetEntry<IPcfVirtualDatasetEntryInputs> {
    constructor() {
        //the built-in header and footer, picked by the open view's parameters, with the grid in the body
        super({ onRender: props => <PcfVirtualDatasetLayout {...props}><PcfDatasetGrid /></PcfVirtualDatasetLayout> })
    }
}
```
`onRender(props)` draws everything under `DatasetControl.Root`; `props.parameters` are the open view's, defaults applied. To compose your own parts, draw them from `DatasetControl.*` instead:
```tsx
super({
    onRender: props => <>
        <DatasetControl.Header>
            <DatasetControl.Header.End>{props.parameters.enableQuickFind && <DatasetControl.QuickFind />}</DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body><PcfDatasetGrid /></DatasetControl.Body>
    </>,
})
```
In an iframe: `super({ frame: { component: createPcfVirtualDatasetFrame('views', onRender) } })` with the frame made at module level. `onConfigureViews: views => views.map(…)` returns the views from the ones in `Views`, before the script changes them, such as to give each a default `control.parameters.licenseKey`; a view the script adds does not go through it. It may be `async`, such as to load records into each view's `dataSource`; it runs on the first mount only. `onSetup` goes where the control is drawn, as for the host's view. `isUnavailable` and `components` work as on `PcfReactEntry`; `PcfUnavailable` shows on a new form by default.
`Views` binding:
```json
[{ "id": "open", "name": "{{t 'deals.open'}}",
   "dataSource": "<fetch><entity name='opportunity'><attribute name='name' /><attribute name='estimatedvalue' /><filter><condition attribute='statecode' operator='eq' value='0' /></filter></entity></fetch>",
   "columns": [{ "name": "estimatedvalue", "displayName": "{{ displayName }} (CZK)" }],
   "control": { "name": "grid", "parameters": { "enableEditing": true, "selectableRows": "multiple", "grouping": {} } },
   "parameters": { "enableViewSwitcher": true, "enableQuickFind": true, "enablePagination": true } }]
```
`Translations` binding: `{ "deals.open": { "1033": "Open deals", "1029": "Otevřené obchody" } }`.

**To change the views from a script before they load** (web resource named in `ClientApiWebresourceName`, function in `ClientApiFunctionName`):
```ts
export const configureDeals = (parameters: IPcfDatasetScriptParameters<IPcfVirtualDatasetConfig>) => {
    parameters.setConfig({
        ...parameters.config,
        views: parameters.config.views?.map(view => ({ ...view, control: { name: 'grid', parameters: { ...view.control?.parameters, enableEditing: true } } })),
    })
}
```

**To run a virtual dataset PCF in the PCF test harness** (`npm start`):
```tsx
import { createPcfVirtualDatasetMock, PcfVirtualDatasetEntry, PcfVirtualDatasetLayout, PcfDatasetGrid } from '@talxis/base-controls'
import { loadDemoConfig } from './local-dev/demo'

export class Views extends PcfVirtualDatasetEntry<IInputs> {
    constructor() {
        //the demo views reach the bundle only through this import
        super({ onRender: props => <PcfVirtualDatasetLayout {...props}><PcfDatasetGrid /></PcfVirtualDatasetLayout>, mock: createPcfVirtualDatasetMock({ onLoadConfig: loadDemoConfig }) })
    }
}
```
Only where the page has no `Xrm`, the mock installs a stand-in `Xrm`, runs `onLoadConfig` as the config script, sets `DataProvider` to `Memory` and `Height` to `100%` over the harness's `"val"` inputs, and stretches the harness's boxes. `inputs` lays other values over those. Any other entry takes `createPcfHarnessMock({ inputs, functions })`, where `functions` are what `Xrm.Utility.executeFunction` calls by name.

**To host a FormXml form:**
```tsx
import * as React from 'react'
import * as ReactDOM from 'react-dom'
import { Spinner } from '@fluentui/react'
import { Form, IPcfXrmFormEntryInputs, LabelsProvider, PcfApp, PcfXrmFormEntry } from '@talxis/base-controls'

export class RecordForm implements ComponentFramework.StandardControl<IPcfXrmFormEntryInputs, {}> {
    private _entry = new PcfXrmFormEntry<IPcfXrmFormEntryInputs>()

    public init(context: ComponentFramework.Context<IPcfXrmFormEntryInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        this._entry.init(context, container)
    }

    public updateView(context: ComponentFramework.Context<IPcfXrmFormEntryInputs>): void {
        this._entry.updateView(context, props => ReactDOM.render(<PcfApp context={props.context}><LabelsProvider labels={props.labels}>
            <Form.Xrm.Root key={props.loadVersion} onLoad={props.onLoad} onFormReady={({ formContext }) => props.onFormReady(formContext)} />
        </LabelsProvider></PcfApp>, props.container), container => ReactDOM.render(<Spinner />, container))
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

**To translate the controls through resx:** list one `<resx path="strings/translations.<lcid>.resx" />` per language in the manifest, and add to them the label keys you translate (`localization.md`, "Resx"). `PcfApp` reads them back. Every key and its English text is in `localization.md`, "Every label key".

**To follow the host's theme:** nothing to do under `PcfApp`: it builds the controls' theme from `context.fluentDesignLanguage`. Outside it, `createThemeBuilder({ fluentDesignLanguage: context.fluentDesignLanguage }).getTheme()` (`theming.md`).

**To call Dataverse from inside the frame:** use `window.Xrm` (copied from the page) or `usePcfContext().webAPI`; a `FetchXmlDataProvider` built inside the frame uses them.

## Pitfalls

- **The frame throws *The frame has no script to load; pass `scripts`.*** `createPcfFrame` reloads the script the bundle ran from (`document.currentScript.src` when the module loaded). When the bundle was not loaded from a `<script src>`, build the frame with `createIsolatedComponent(key, Content, { scripts, prepareWindow })` and draw `PcfApp` in `Content` yourself.
- **Module-level code runs twice**: once on the page and once in each frame. Keep it to declarations; `createPcfFrame` keys must be unique in the bundle.
- **A provider made on the page does not work in the frame.** The frame runs its own copy of the libraries; create providers, records and anything checked with `instanceof` inside the frame content.
- **A field control reports nothing.** It writes only a value that differs from its input, on blur for text, number, date and duration fields.
- **State lost on reopen.** Keep the `state` dictionary from `init`, unmount React first, then `context.mode.setControlState(state)` in `destroy`; `PcfReactEntry` does this. Power Apps keeps it for the session only.
- **Strings stay English.** The resx files must exist, be listed in the manifest and hold the label keys.
- **Two spellings of the web resource property**: the dataset entries read `ClientApiWebresourceName`, `PcfXrmFormEntry` reads `ClientApiWebResourceName`. Name the manifest property to match the entry.
- **`Xrm.Utility.executeFunction` is not in the documented Dataverse client API.** The config scripts (both dataset entries and `PcfXrmFormEntry`) need a host that provides it.
- **`ClientApiFunctionName` without `ClientApiWebresourceName`** throws *The "ClientApiWebresourceName" parameter is required…*; a script that never calls `setConfig` leaves the control loading.
- **Field binding with `DataProvider` `Memory`**: `EntityMetadata` must hold at least `PrimaryIdAttribute`, and each view's `dataSource` is the records array.
- **`PcfXrmFormEntry` labels** come from plain resx keys `save`, `saving`, `saved`, `unsavedChanges`, `groupedNotificationsSummary`, not the label keys.
- **The dataset grid shows "Save the record to see this data."** on a new record's form until the record is saved; a home page always draws.
- **Stand-in `Xrm`.** In a frame without a page `Xrm` (a test harness), the first `App` or `PcfContextProvider` installs one whose Web API and navigation throw.
- **React 18 `createRoot`** is outside the peer range; use `ReactDOM.render`.
