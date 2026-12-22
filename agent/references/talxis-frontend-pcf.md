# Build a PCF control

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers a PCF project on the library: packages, manifest, entry class, bundle, frame and trying it locally.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

Read this to write a PCF (Power Apps Component Framework) control of your own with the library's controls in it. For a PCF that shows a view's records, read this file up to "Build settings that matter", then `talxis-frontend-pcf-dataset.md`. To put the ready-made Grid or VirtualDataset on a form without writing a control, read `talxis-frontend-packaged-pcf.md`.

## A field control, from an empty folder to a build

Run this in a new, empty folder. `pac pcf init` fails when the folder already has a `package.json` or a project file (`*.csproj`, `*.pcfproj`), and says little about why.

```bash
mkdir NoteField && cd NoteField
pac pcf init --namespace Contoso --name NoteField --template field --run-npm-install false
npm pkg set overrides.webpack=5.113.0
npm install -D -E @types/react@17 @types/react-dom@17
npm install -E @talxis/frontend @fluentui/react@8.121.5 react@17 react-dom@17
```

Do not add `--framework react`: that makes a virtual control, which shares the host's React, and the library's entries are standard controls that bring their own.

Replace the scaffolded files and delete the ones you do not use. `NoteField/ControlManifest.Input.xml`:

```xml
<?xml version="1.0" encoding="utf-8" ?>
<manifest>
  <control namespace="Contoso" constructor="NoteField" version="1.0.0" display-name-key="NoteField" description-key="NoteField_Desc" control-type="standard">
    <property name="value" display-name-key="Value" of-type="SingleLine.Text" usage="bound" required="true" />
    <resources>
      <code path="index.ts" order="1" />
      <resx path="strings/NoteField.1033.resx" version="1.0.0" />
    </resources>
  </control>
</manifest>
```

`NoteField/index.ts`, the entry. Its class has the manifest's `constructor` name and is the file's only export:

```ts
import * as React from 'react'
import { PcfReactEntry } from '@talxis/frontend'
import type { IInputs, IOutputs } from './generated/ManifestTypes'
import { NoteEditor } from './NoteEditor'

export class NoteField extends PcfReactEntry<IInputs, IOutputs> {
    constructor() {
        super({ onRender: props => React.createElement(NoteEditor, props) })
    }
}
```

`NoteField/NoteEditor.tsx`, everything the control draws:

```tsx
import * as React from 'react'
import { TextField, usePcfContext, type IPcfReactEntryProps } from '@talxis/frontend'
import type { IInputs, IOutputs } from './generated/ManifestTypes'

export const NoteEditor = (props: IPcfReactEntryProps<IInputs, IOutputs>) => {
    const context = usePcfContext()
    return <TextField
        context={context}
        parameters={props.context.parameters}
        onNotifyOutputChanged={outputs => props.onNotifyOutputChanged({ value: outputs.value ?? undefined })}
    />
}
```

`NoteField/strings/NoteField.1033.resx` holds the texts the manifest names, one `<data name="Value" xml:space="preserve"><value>Note</value></data>` for each.

```bash
npm run build                             # development
npm run build -- --buildMode production   # what you ship
```

`npm run build` writes `generated/ManifestTypes.d.ts` from the manifest, so `IInputs` exists after the first run. The result is `out/controls/NoteField/bundle.js`, about 0.6 MB in production.

The names line up because the bound property is called `value`: a field control reads `parameters.value`, so `props.context.parameters` fits as it is. For the other field controls and their parameters read `talxis-frontend-fields.md`.

## Build settings that matter

| Setting | Why |
|---|---|
| `"overrides": { "webpack": "5.113.0" }` | `pcf-scripts` takes the newest webpack 5. The minifier in 5.114.0 to 5.114.2 breaks some of the library's code: the production build passes, then the control fails with `TypeError: 0?.isColPendingInference is not a function`. After a production build, `grep -c "void 0?\." out/controls/*/bundle.js` must print `0` |
| Production build | A development bundle of a control with a grid is about 12.4 MB, a production one 3.1 MB. A production build stops with an error above 5 MB. For the solution build put `"buildMode": "production"` into `pcfconfig.json`, beside `outDir` |
| React 17 and its types, installed exactly as above | The library supports React 16.8 to 17 here. Installing `react` without a version brings 19, which does not work |
| `@fluentui/react` 8.121.5 | The highest version the library accepts |
| `tsconfig.json`, `eslint.config.mjs` | Keep the template's |
| CSS, fonts, icons | Nothing to configure: the controls carry their styles, and Fluent UI loads its icon font from Microsoft's CDN |
| `featureconfig.json`, own webpack config, esbuild | Not needed. Leave the feature flags alone |

Two rules of `pcf-scripts` shape the files:

- **`index.ts` exports one class and nothing else.** Put JSX into `.tsx` files beside it, as above.
- **The bundle is one file.** `import()` does not split it, so a lazy import saves nothing.

Import records, columns and providers from `@talxis/frontend/data`. Do not install `@talxis/client-libraries`: a second copy enlarges the bundle and breaks `instanceof`.

## Choose the entry class

| The control shows | Extend | Read |
|---|---|---|
| One field, or anything of your own: an app, a map, a task grid | `PcfReactEntry` | this file |
| The records of a view or a subgrid | `PcfBoundDatasetEntry` | `talxis-frontend-pcf-dataset.md` |
| One or more views you define as JSON | `PcfVirtualDatasetEntry` | `talxis-frontend-pcf-dataset.md` |
| A form described by FormXml | your own class with the helper `PcfXrmFormEntry` | `talxis-frontend-formxml.md`, "Host it in a PCF" |

`PcfReactEntry` does what a PCF class has to: draws your content on every `updateView`, keeps the last outputs for `getOutputs`, hands the state back to the host in `destroy`, and wraps the content in `PcfApp`. Do not add an `App` of your own.

`PcfApp` is `App` for a PCF. Your content gets from it:

- **The context.** `usePcfContext()` returns the host's context with the library's `formatting` added. Dates, numbers and money follow the user's settings in the host. For anything else the context offers read `talxis-frontend-app.md`, "The context".
- **The theme.** `useTheme()` returns the host's theme as a Fluent UI theme, so the control looks like the app around it.
- **The texts**, from the control's resx files (below).
- **The state.** A `stateKey` on a list is enough for it to come back as the user left it; the host keeps it for the session (`talxis-frontend-state.md`).
- **An error screen.** What the content throws while it renders shows as a bar with *Details* and *Try again*.

## Draw in a frame of its own

In place, the host page's global CSS reaches your control. When that breaks the look, or the control is large, draw it in an iframe. `DealsFrame.tsx`:

```tsx
import * as React from 'react'
import { createPcfFrame, type IPcfReactEntryProps } from '@talxis/frontend'
import type { IInputs } from './generated/ManifestTypes'
import { DealsApp } from './DealsApp'

export const DealsFrame = createPcfFrame('deals', (props: IPcfReactEntryProps<IInputs>) => <DealsApp height={props.height} />)
```

`index.ts`:

```ts
import * as React from 'react'
import { PcfReactEntry } from '@talxis/frontend'
import type { IInputs } from './generated/ManifestTypes'
import { DealsFrame } from './DealsFrame'

export class Deals extends PcfReactEntry<IInputs> {
    constructor() {
        super({ onRenderFrame: props => React.createElement(DealsFrame, { ...props, frame: { ...props.frame, title: 'Deals' } }) })
    }
}
```

- Call `createPcfFrame` at the top of a module, with a key that is unique in the bundle.
- The bundle runs twice, on the page and in the frame. Keep top-level code to declarations.
- The frame is another window with its own React. Create providers, components and hooks inside the content. A React component made in `index.ts` and handed in fails with *Invalid hook call*.
- `window.Xrm` is there: the page's one is copied in before your code runs.
- Menus and panels cannot leave the frame. Give it room.
- More about frames: `talxis-frontend-isolated-frame.md`, "What is different inside a frame".

## Set the height

Declare the property in the manifest and the maker decides:

```xml
<property name="Height" display-name-key="Height" of-type="SingleLine.Text" usage="input" required="false" />
```

| `Height` | |
|---|---|
| empty | The control is as tall as its content |
| `500px` | That height |
| `100%` | Fills the section. A normal section has no height of its own, so this needs a tab with *Expand to full tab* |

Your content gets the value as `props.height`; pass it to the list or form in it (`height={props.height}`). To decide it in code, pass `getHeight: context => '400px'` to the entry.

## Wait until the record is saved

A control that needs the record's id cannot work on a new form. While `isUnavailable` returns `true`, the control shows *Save the record to see this data.* and does not draw your content:

```ts
import * as React from 'react'
import { isNewForm, PcfReactEntry } from '@talxis/frontend'
import type { IInputs } from './generated/ManifestTypes'
import { VisitsPage } from './VisitsPage'

export class Visits extends PcfReactEntry<IInputs> {
    constructor() {
        super({ onRender: () => React.createElement(VisitsPage), isUnavailable: isNewForm })
    }
}
```

## Load Dataverse records

Use `FetchXmlDataProvider` inside `onLoad` as in any app (`talxis-frontend-data.md`, "Dataverse with FetchXML"); it calls `window.Xrm`. For a single call use `usePcfContext().webAPI`. The manifest has to ask for both features, inside `<control>` after `<resources>`:

```xml
<feature-usage>
  <uses-feature name="Utility" required="true" />
  <uses-feature name="WebAPI" required="true" />
</feature-usage>
```

## Translate the control

List one resx file per language in the manifest (`strings/NoteField.1029.resx` for Czech, 1029 being the language id). Two kinds of text go in:

- your own and the manifest's, read with `usePcfContext().resources.getString('Deals_Title')`;
- the library's, by its label keys, such as `<data name="grid.valueLocked" xml:space="preserve"><value>Hodnotu nelze změnit.</value></data>`. A key you leave out stays English. All keys: `talxis-frontend-label-keys.md`. The package has some languages ready: wrap the content in `<LabelsProvider labels={CZECH_LABELS}>` when `usePcfContext().userSettings.languageId` is 1029 (`talxis-frontend-localization.md`).

`PcfApp` reads every defined key, also of labels you defined yourself. A `userSettings` of yours has no effect in a PCF: the host decides the language and the formats.

## Try it without Dataverse

`npm start` opens the PCF test harness. A field control works in it as it is. The harness has no `Xrm`, so give a control that needs one a stand-in and its inputs:

```ts
import * as React from 'react'
import { createPcfHarnessMock, PcfReactEntry } from '@talxis/frontend'
import type { IInputs } from './generated/ManifestTypes'
import { DealsPage } from './DealsPage'

export class Deals extends PcfReactEntry<IInputs> {
    constructor() {
        super({
            onRender: props => React.createElement(DealsPage, props),
            mock: createPcfHarnessMock<IInputs>({ inputs: { Height: '100%' } }),
        })
    }
}
```

The mock acts only on a page without `Xrm`, so it may stay in the shipped control. Its `Xrm` has no Web API: a call throws. Load memory records when `window.Xrm` had none, or answer the calls yourself in a plain page as in `talxis-frontend-pcf-dataset.md`, "Try it without Dataverse", which works for every PCF.

## Write the class yourself

Only when `PcfReactEntry` is in the way, such as in an existing control. Wrap the content in `PcfApp` and keep the order in `destroy`:

```tsx
import * as React from 'react'
import * as ReactDOM from 'react-dom'
import { PcfApp } from '@talxis/frontend'
import type { IInputs, IOutputs } from './generated/ManifestTypes'
import { DealsPage } from './DealsPage'

export class Deals implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private _container!: HTMLDivElement
    private _context!: ComponentFramework.Context<IInputs>
    private _state: ComponentFramework.Dictionary = {}

    public init(context: ComponentFramework.Context<IInputs>, _notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        this._container = container
        this._state = state ?? {}
    }

    public updateView(context: ComponentFramework.Context<IInputs>): void {
        this._context = context
        ReactDOM.render(<PcfApp context={context} state={this._state}><DealsPage /></PcfApp>, this._container)
    }

    public getOutputs(): IOutputs {
        return {}
    }

    public destroy(): void {
        //the controls write their state as they unmount
        ReactDOM.unmountComponentAtNode(this._container)
        this._context.mode.setControlState(this._state)
    }
}
```

## Reference

`new PcfReactEntry<IInputs, IOutputs>(parameters)`:

| Parameter | |
|---|---|
| `onRender(props)` | Draws in place. `props`: `context` (the host's, typed by `IInputs`), `height`, `state`, `onNotifyOutputChanged(outputs)` |
| `onRenderFrame(props)` | Instead of `onRender`: draws the component from `createPcfFrame`. Spread all of `props` on it |
| `isUnavailable(context)` | Shows the message instead of the content |
| `getHeight(context)` | Replaces the `Height` property |
| `components` | `error` and `unavailable`: the slots of the two messages the entry draws |
| `mock` | The stand-in for the harness |

| Name | |
|---|---|
| `PcfApp` | Props `context`, `state?`, `components?: { error }` |
| `createPcfFrame(key, Content)` | A component for `onRenderFrame` |
| `createPcfHarnessMock({ inputs, functions })` | `functions` are what `Xrm.Utility.executeFunction` finds by name |
| `isNewForm(context)`, `getPcfHeight(context)` | The defaults the entries use |

## Pitfalls

- **`onNotifyOutputChanged` is not called while typing.** Text, number, date and duration fields report on blur, and only a value that differs from the input. An empty field reports `undefined`.
- **"The frame has no script to load; pass `scripts`."** The frame loads the bundle again from its `<script src>`. A page that evaluates the bundle as text has none.
- **Nothing is drawn and the console shows a broken regular expression.** A test page of your own needs `<meta charset="utf-8">`.
- **A watermark over a grid.** The grid of both dataset entries, grouping and cell ranges need an AG Grid licence key (`talxis-frontend-grid.md`, "Licence").
- **A new version does not show in Power Apps.** Raise `version` in the manifest with every import.
