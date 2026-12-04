# Setup

`@talxis/base-controls` is a React 16.8/17 library of business controls (DatasetControl, Grid, TaskGrid + Gantt, Checklist, Form, Map, field controls) built on Fluent UI v8 and the PCF (Power Apps Component Framework) contract. It runs in any React app and inside Power Apps as a PCF control. Read this first: install, the root providers every control needs, and the two ways to host it (your own React app, or a PCF).

## Imports

| From | What |
|---|---|
| `@talxis/base-controls` | Everything except the Gantt chart: controls, providers, theming, labels, state, PCF entries |
| `@talxis/base-controls/gantt` | `TaskGantt` and its modules (`createLibraryModule`, `createLinksModule`, ...), `GANTT_LABELS`, gantt types. Kept apart because it pulls in `dhtmlx-gantt` and its CSS |
| `@talxis/client-libraries` | Data providers and data types: `MemoryDataProvider`, `FetchXmlDataProvider`, `DataProvider`, `DataTypes`, `IColumn`, `IRecord`, `Operators`, `Type`, `TotalRow` |
| `@fluentui/react` (v8) | Fluent components you put beside the controls, `initializeIcons` |

## Install

```bash
npm install @talxis/base-controls @talxis/client-libraries @fluentui/react@8.121.5
```

| Package | Range | Kind |
|---|---|---|
| `react`, `react-dom` | `^16.8.6 \|\| ^17.0.2` | peer |
| `@fluentui/react` | `<=8.121.5` | peer |
| `@talxis/client-libraries` | bundled as a dependency; install it yourself because your code imports from it | dependency |
| `ag-grid-community`, `ag-grid-enterprise`, `ag-grid-react` | `36.2.0` exact | dependency (Grid) |
| `dhtmlx-gantt` | `^10.0.3` | dependency (`/gantt` only) |
| `leaflet`, `react-leaflet@3`, `@vis.gl/react-google-maps` | — | dependency (Map) |
| `@fluentui/react-components` (v9) | — | not used by the library; install only for v9 parts of your own |
| `@types/powerapps-component-framework`, `@types/xrm` | — | dependency; installed with the package. They type `IColumn.displayName`, `isPrimary`, the metadata's `PrimaryNameAttribute`/`LogicalName` and `context.formatting`. A project whose tsconfig sets `types` must list them: `"types": ["powerapps-component-framework", "xrm"]`. |

CSS: none for most controls (styles are `mergeStyleSets` and AG Grid's JS theme). `LeafletMap` needs `import 'leaflet/dist/leaflet.css'` once in your app. `createLibraryModule()` from `/gantt` imports `dhtmlx-gantt/codebase/dhtmlxgantt.css` itself; with `createProLibraryModule` you import the PRO build's stylesheet.

## Minimal usage

```tsx
import React from 'react'
import ReactDOM from 'react-dom'
import { initializeIcons } from '@fluentui/react'
import { AppThemeProvider, ClientSideGrid, DatasetControl, PcfContextProvider } from '@talxis/base-controls'
import { DataTypes, MemoryDataProvider } from '@talxis/client-libraries'

//once per window: the controls draw Fluent's icon font
initializeIcons()

const ROWS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', value: 4000, stage: 2 },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', value: 21500, stage: 1 },
]

//onLoad runs on every load, so build a new provider each time over data kept outside
const loadDeals = async () => ({
    provider: new MemoryDataProvider({
        dataSource: ROWS,
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
        columns: [
            { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'value', displayName: 'Value', dataType: DataTypes.Currency },
            { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, metadata: { OptionSet: [
                { Value: 1, Label: 'Qualify', Color: '#605e5c' },
                { Value: 2, Label: 'Won', Color: '#107c10' },
            ] } },
        ],
    }),
})

const App = () => <PcfContextProvider>
    <AppThemeProvider>
        <DatasetControl onLoad={loadDeals} height='400px'>
            <DatasetControl.Body>
                <ClientSideGrid enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl>
    </AppThemeProvider>
</PcfContextProvider>

ReactDOM.render(<App />, document.getElementById('root'))
```

## API

### Root providers

Put them once around the whole application. Order used by the library's own `PcfRoot`: `PcfContextProvider` > `StateProvider` > `AppThemeProvider` > `LabelsProvider`.

| Provider | Props | Required | Without it |
|---|---|---|---|
| `PcfContextProvider` | `context?: ComponentFramework.Context<any>`, `userSettings?: { lcid?: number; formatInfoCultureName?: string }`, `children` | yes | controls throw `This component must be rendered within PcfContext.Provider.` |
| `AppThemeProvider` | `theme?: ITheme`, `applyTo?: 'element' \| 'none'` (default `'element'`), any `div` attribute, `ref` | yes | controls throw `Base Controls need an AppThemeProvider above them` |
| `StateProvider` | `store?: IStateStore`, `children` | no | every control shares one page-wide in-memory `StateStore` |
| `LabelsProvider` | `labels: Labels` **or** `service: LabelsService`, `children` | no | English defaults |

Details: [state-and-layout.md](state-and-layout.md) (PCF context, state), [theming.md](theming.md), [localization.md](localization.md).

### PCF entry points (`src/pcf/entries`, exported from the root)

| Export | Kind | Use |
|---|---|---|
| `PcfRoot` | component `{ context, state?, className?, children }` | All root providers from a PCF context in one: `PcfContextProvider`, a `StateStore` over `state`, app theme from `context.fluentDesignLanguage.applicationTheme`, theme from `context.fluentDesignLanguage`, labels from `context.resources` (resx), `initializeIcons()` once |
| `createPcfFrame(key, Content)` | `(string, ComponentType<TProps>) => PcfFrameHost<TProps>` | Renders `Content` under `PcfRoot` inside an isolated iframe; copies the page's `window.Xrm` into the frame; call at module level |
| `PcfEntry<TInputs, TProps>` | class implementing `StandardControl` | Constructor `{ frame, title }`; renders the frame, reads the `Height` input (`'100%'` fills the section), keeps `state` via `mode.setControlState` on `destroy`, shows a message while the form's record is unsaved. Override `getFrameProps(context)` to pass more props |
| `PcfFieldBindingEntry` + `createPcfFieldBindingFrame(key, Body)` + `PcfFieldBindingGrid` | field-bound PCF | A DatasetControl whose views come from the `Views` JSON binding (`IPcfBindingView[]`), provider from `DataProvider` (`'Memory' \| 'FetchXml'`) |
| `PcfDatasetBindingEntry` + `createPcfDatasetBindingFrame(key, Body)` + `PcfDatasetBindingGrid` + `POWER_APPS_GRID_BODY` | dataset-bound PCF | A DatasetControl over the host's `Dataset` view; grid set up from `Enable*` bindings (`IPcfDatasetBindingGridInputs`) |
| `PcfXrmFormEntry` | helper class (not a `StandardControl`) | `init(context, container)`, `updateView(context, onRenderForm, onRenderLoading?)`; a FormXml form whose config a client API script sets |
| `PcfDatasetControlGrid`, `createPcfDatasetControlGridModules(parameters)` | grid body | The grid a view's `control.parameters` (`IPcfDatasetControlGridParameters`) set up |
| `createPowerAppsInlineRibbonModule` | grid module | Host ribbon commands inside rows |

Binding inputs (`IPcfBindingEntryInputs`): `Height`, `EntityMetadata` (JSON), `Translations` (JSON), `ClientApiWebresourceName`, `ClientApiFunctionName` (called with `IPcfBindingScriptParameters { datasetControl, controlId, config, setConfig }`; the control waits for `setConfig`), `EnablePagination`, `EnablePageSizeSwitcher`. Field binding adds `Views`, `DataProvider`, `EnableViewSwitcher`, `EnableQuickFind`, `EnableCommandBar`, `EnableEditColumns`. Dataset binding adds `Dataset`, `CommandRecords?`, `Columns` (JSON) and the grid flags.

## Recipes

**To render inside your own PCF control** (no iframe):
```tsx
import ReactDOM from 'react-dom'
import { AppThemeProvider, IStateDictionary, PcfContextProvider, StateProvider, StateStore } from '@talxis/base-controls'
import { App } from './App'

export class MyControl implements ComponentFramework.StandardControl<{}, {}> {
    private _container!: HTMLDivElement
    private _context!: ComponentFramework.Context<{}>
    private _state!: IStateDictionary
    private _store!: StateStore

    public init(context: ComponentFramework.Context<{}>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement) {
        this._container = container
        this._state = state ?? {}
        this._store = new StateStore({ state: this._state })
    }

    public updateView(context: ComponentFramework.Context<{}>) {
        this._context = context
        ReactDOM.render(<PcfContextProvider context={context}>
            <StateProvider store={this._store}>
                <AppThemeProvider><App /></AppThemeProvider>
            </StateProvider>
        </PcfContextProvider>, this._container)
    }

    public getOutputs() { return {} }

    public destroy() {
        //controls write their state as they unmount
        ReactDOM.unmountComponentAtNode(this._container)
        this._context.mode.setControlState(this._state)
    }
}
```

**To get every provider (theme, labels from resx, state) from the PCF context in one component:**
```tsx
ReactDOM.render(<PcfRoot context={context} state={this._state}><App /></PcfRoot>, container)
```

**To run your PCF content in an isolated iframe with the stock entry:**
```tsx
import { createPcfFrame, IPcfEntryInputs, PcfEntry } from '@talxis/base-controls'
import { App } from './App'

const Frame = createPcfFrame('my-app', App)

export class MyControl extends PcfEntry<IPcfEntryInputs> {
    constructor() {
        super({ frame: Frame, title: 'My app' })
    }
}
```

**To ship the ready-made dataset-bound grid PCF:**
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

**To ship the field-bound grid PCF (views from JSON):**
```tsx
import { createPcfFieldBindingFrame, IPcfFieldBindingEntryInputs, PcfFieldBindingEntry, PcfFieldBindingGrid } from '@talxis/base-controls'

const Frame = createPcfFieldBindingFrame('views', PcfFieldBindingGrid)

export class Views extends PcfFieldBindingEntry<IPcfFieldBindingEntryInputs> {
    constructor() {
        super({ frame: Frame })
    }
}
```

**To use the Gantt chart:**
```tsx
import { createRowSelectionModule, createTaskEditingModule, DatasetControl, ITaskDatasetControlProps, TaskDatasetControl, TaskGrid } from '@talxis/base-controls'
import { createLibraryModule, TaskGantt } from '@talxis/base-controls/gantt'

//createLibraryModule is the MIT build; createProLibraryModule takes a PRO build
const ganttModules = [createLibraryModule()]

const Plan = (props: { onLoad: ITaskDatasetControlProps['onLoad'] }) => <TaskDatasetControl onLoad={props.onLoad} height='500px'>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={60}>
            <TaskGrid modules={[createRowSelectionModule({ mode: 'multiple' }), createTaskEditingModule()]} />
            <TaskGantt modules={ganttModules} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskDatasetControl>
```

**To format for a culture outside Power Apps:** `<PcfContextProvider userSettings={{ lcid: 1029, formatInfoCultureName: 'cs-CZ' }}>`.

**To unlock AG Grid Enterprise features:** add `createLicenseModule({ key })` to the grid's `modules`.

## Pitfalls

- **React 18 root API.** Peer range is React 16.8/17 and the library mounts with `ReactDOM.render` (frames, PCF entries). Use `ReactDOM.render`, not `createRoot`.
- **Fluent above 8.121.5** is outside the peer range; pin `@fluentui/react@8.121.5`.
- **Squares instead of icons.** Call `initializeIcons()` from `@fluentui/react` once per window. `PcfRoot` does it for you; an isolated frame is its own window and needs its own call.
- **"Hooks can only be called inside of the body of a function component"** when the library is linked locally: two copies of React. Link the host's `react`/`react-dom` into the library (`npm link <path-to-react> <path-to-react-dom>`).
- **Two copies of `@talxis/client-libraries`** (yours and the library's) break `instanceof` and shared caches. Keep one version: `npm ls @talxis/client-libraries`.
- **Gantt from the root import** does not exist: import `TaskGantt` and its modules from `@talxis/base-controls/gantt`, and add `createLibraryModule()` (or `createProLibraryModule`) to `TaskGantt`'s `modules`.
- **`window.Xrm` appears out of nowhere.** Without `window.Xrm`, the first `PcfContextProvider` (no `context`) assigns a stand-in `window.Xrm` whose `WebApi`, `openForm`, `navigateTo` throw. Do not detect "running in Power Apps" with `!!window.Xrm` after a provider has rendered; decide before rendering, or pass the real `context`.
- **Controls keep what they mounted with.** Theme, culture and labels are read at mount; change them and remount the control with a new `key`.
- **`onLoad` creates the provider on every load.** Keep the rows outside `onLoad`; a `DatasetControl` destroys the provider it returned on unmount and reload unless `destroyProviderOnUnmount={false}`.
