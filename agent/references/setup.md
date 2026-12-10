# Setup

`@talxis/base-controls` is a React 16.8/17 library of business controls (DatasetControl, Grid, TaskGrid + Gantt, Checklist, Form, Map, field controls) built on Fluent UI v8 and the PCF (Power Apps Component Framework) contract. It runs in any React app and inside Power Apps as a PCF control. Read this first: install, `App`, which every control needs above it, and the two ways to host it (your own React app, or a PCF: `pcf.md`).

## Imports

| From | What |
|---|---|
| `@talxis/base-controls` | Everything except the Gantt chart: controls, providers, theming, labels, state, PCF entries |
| `@talxis/base-controls/gantt` | `TaskGantt` and its modules (`createLibraryModule`, `createLinksModule`, ...), `GANTT_LABELS`, gantt types. Kept apart because it pulls in `dhtmlx-gantt` and its CSS |
| `@talxis/base-controls/data` | Data providers and data types, re-exported from `@talxis/client-libraries`: `MemoryDataProvider`, `FetchXmlDataProvider`, `DataProvider`, `DataTypes`, `IColumn`, `IRecord`, `Operators`, `Type`, `TotalRow` |
| `@fluentui/react` (v8) | Fluent components you put beside the controls |

## Install

```bash
npm install @talxis/base-controls @fluentui/react@8.121.5
```

| Package | Range | Kind |
|---|---|---|
| `react`, `react-dom` | `^16.8.6 \|\| ^17.0.2` | peer |
| `@fluentui/react` | `<=8.121.5` | peer |
| `@talxis/client-libraries` | installed with the library; import it through `@talxis/base-controls/data` | dependency |
| `ag-grid-community`, `ag-grid-enterprise`, `ag-grid-react` | `36.2.0` exact | dependency (Grid) |
| `dhtmlx-gantt` | `10.0.3` | dependency (`/gantt` only), pinned: 10.1 stops hiding non-working days |
| `leaflet`, `react-leaflet@3`, `@vis.gl/react-google-maps` | — | dependency (Map) |
| `@fluentui/react-components` (v9) | — | not used by the library; install only for v9 parts of your own |
| `@types/powerapps-component-framework`, `@types/xrm` | — | dependency; installed with the package. They type `IColumn.displayName`, `isPrimary`, the metadata's `PrimaryNameAttribute`/`LogicalName` and `context.formatting`. A project whose tsconfig sets `types` must list them: `"types": ["powerapps-component-framework", "xrm"]`. |

CSS: none for most controls (styles are `mergeStyleSets` and AG Grid's JS theme). `Map.Leaflet` needs `import 'leaflet/dist/leaflet.css'` once in your app. `createLibraryModule()` from `/gantt` imports `dhtmlx-gantt/codebase/dhtmlxgantt.css` itself; with `createProLibraryModule` you import the PRO build's stylesheet.

## Minimal usage

```tsx
import React from 'react'
import ReactDOM from 'react-dom'
import { Grid, App, DatasetControl } from '@talxis/base-controls'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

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
            { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText },
            { name: 'value', displayName: 'Value', dataType: DataTypes.Currency },
            { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, metadata: { OptionSet: [
                { Value: 1, Label: 'Qualify', Color: '#605e5c' },
                { Value: 2, Label: 'Won', Color: '#107c10' },
            ] } },
        ],
    }),
})

const Deals = () => <DatasetControl.Root onLoad={loadDeals} height='400px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl.Root>

ReactDOM.render(<App><Deals /></App>, document.getElementById('root'))
```

## API

### `App`

Wrap the whole application in `App` once. It gives every control below it the PCF context, a state store, the application theme and the strings, and calls Fluent's `initializeIcons()` the first time it renders in a window. Do not assemble the providers below by hand for the root, and do not call `initializeIcons()` yourself.

| Prop | Type | Without it |
|---|---|---|
| `userSettings` | `{ lcid?: number; formatInfoCultureName?: string }` | `1033` and `'en-US'`. The culture dates, numbers and money are formatted in. `App` builds a PCF context with stand-ins for the host from it (`state-and-layout.md`); a PCF uses `PcfRoot` |
| `stateStore` | `IStateStore` | A new in-memory `StateStore` for this `App` (`state-and-layout.md`) |
| `labels` | `{ labels: Labels }` or `{ service: LabelsService }` | English. Laid over the defaults; keys it leaves out stay English (`localization.md`) |
| `appTheme` | `ITheme` | The Fluent theme above it, else the default theme. Every control, menu, panel and dialog draws in it (`theming.md`) |
| `className` | `string` | Put on the `div` `App` paints in the application theme |
| `children` | `ReactNode` | |

`App` is `PcfContextProvider` > `StateProvider` > `AppThemeProvider` > `LabelsProvider`. `PcfRoot` renders the same layers for a PCF, the host's context through `PcfHostContextProvider` (`pcf.md`).

### The providers inside `App`

Each is exported on its own. Use one inside the app when only part of a page needs something else: an area in another theme, a part in another culture or wording, a part with its own state.

| Provider | Props | Inside an app, for | Without one above a control |
|---|---|---|---|
| `PcfContextProvider` | `userSettings?: { lcid?: number; formatInfoCultureName?: string }`, `children` | Part of a page formatting values in another culture | The control throws `This component must be rendered within PcfContext.Provider.` |
| `PcfHostContextProvider` | `context: ComponentFramework.Context<any>`, `children` | A tree drawn with a host's PCF context; `PcfRoot` renders it (`pcf.md`) | as above |
| `AppThemeProvider` | `theme?: ITheme`, `applyTo?: 'element' \| 'none'` (default `'element'`), any `div` attribute, `ref` | An area whose menus and dialogs draw in another application theme; `ThemeProvider` is enough for an area's own look | The control throws `Base Controls need an AppThemeProvider above them` |
| `StateProvider` | `store?: IStateStore`, `children` | A part that keeps its state in a store of its own, such as a parent's scope | Every control shares one page-wide in-memory `StateStore` |
| `LabelsProvider` | `labels: Labels` **or** `service: LabelsService`, `children` | One control or area with other wording or in another language | English defaults |

Details: [state-and-layout.md](state-and-layout.md) (PCF context, state), [theming.md](theming.md), [localization.md](localization.md).

### PCF

To run the controls in a Power Apps PCF control (`PcfRoot`, `PcfEntry`, `createPcfFrame`, the dataset, field-binding and form entries, the manifest, resx), read `pcf.md`.

## Recipes

**To use the Gantt chart:**
```tsx
import { createRowSelectionModule, createTaskEditingModule, DatasetControl, ITaskGridLoadResult, ITaskRuntime, TaskGrid } from '@talxis/base-controls'
import { createLibraryModule, TaskGantt } from '@talxis/base-controls/gantt'

//createLibraryModule is the MIT build; createProLibraryModule takes a PRO build
const ganttModules = [createLibraryModule()]

const Plan = (props: { onLoad: (taskRuntime: ITaskRuntime) => Promise<ITaskGridLoadResult> }) => <TaskGrid.DatasetControl onLoad={props.onLoad} height='500px'>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={60}>
            <TaskGrid.Root modules={[createRowSelectionModule({ mode: 'multiple' }), createTaskEditingModule()]} />
            <TaskGantt.Root modules={ganttModules} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
```

**To format for a culture outside Power Apps:** `<App userSettings={{ lcid: 1029, formatInfoCultureName: 'cs-CZ' }}>`.

**To unlock AG Grid Enterprise features:** add `createLicenseModule({ key })` to the grid's `modules`.

## Pitfalls

- **React 18 root API.** Peer range is React 16.8/17 and the library mounts with `ReactDOM.render` (frames, PCF entries). Use `ReactDOM.render`, not `createRoot`.
- **Fluent above 8.121.5** is outside the peer range; pin `@fluentui/react@8.121.5`.
- **Squares instead of icons.** Fluent's icon font is not loaded: render the app inside `App`, which loads it once per window. An isolated frame is its own window: render `App` in the frame's content too.
- **"Hooks can only be called inside of the body of a function component"** when the library is linked locally: two copies of React. Link the host's `react`/`react-dom` into the library (`npm link <path-to-react> <path-to-react-dom>`).
- **Two copies of `@talxis/client-libraries`** (an own install beside the library's) break `instanceof` and shared caches. Import from `@talxis/base-controls/data` and do not install it yourself: `npm ls @talxis/client-libraries`.
- **Gantt from the root import** does not exist: import `TaskGantt` and its modules from `@talxis/base-controls/gantt`, and add `createLibraryModule()` (or `createProLibraryModule`) to `TaskGantt`'s `modules`.
- **`window.Xrm` appears out of nowhere.** Without `window.Xrm`, the first `App` or `PcfContextProvider` to render assigns a stand-in `window.Xrm`. Its `WebApi`, `openForm` and `navigateTo` throw. Do not detect "running in Power Apps" with `!!window.Xrm` after `App` has rendered; decide before rendering.
- **Controls keep what they mounted with.** Theme, culture and labels are read at mount; change them and remount the control with a new `key`.
- **`onLoad` creates the provider on every load.** Keep the rows outside `onLoad`; a `DatasetControl` destroys the provider it returned on unmount and reload unless `destroyProviderOnUnmount={false}`.
