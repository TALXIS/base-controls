# Level 3: a PCF control

A PCF control built with the library: a `ControlManifest.Input.xml` and an `index.ts` class that Power Apps or the Portal calls. The host hands it a PCF context and the page has `window.Xrm`, so the Dataverse parts work here: `FetchXmlDataProvider`, the lookups' search, the Dataverse stores.

## Start from an entry

Always. An entry renders `PcfApp`, the PCF's `App`, and owns `init`, `updateView`, the height, the state, errors and unmounting. Never write `ReactDOM.render`, `init` or `updateView` yourself, and never render `App` in a PCF. The exception is `PcfXrmFormEntry`, a helper: there you write the `StandardControl`, render `PcfApp` into the container it hands you, and unmount it in `destroy`.

A dataset PCF is *virtual* (it brings its own views in a JSON binding: `PcfVirtualDataset…`) or *bound* (it shows the view its host hands it: `PcfBoundDataset…`). `PcfDataset…` names serve both, `PowerAppsDataset…` names only what a bound PCF uses in Power Apps.

| The PCF shows | Use | The class |
|---|---|---|
| Your own UI, drawn straight into the host's container | `PcfReactEntry` with `{ onRender }` | `class X extends PcfReactEntry<IInputs, IOutputs>` |
| Your own UI, in an iframe away from the host's CSS | `createPcfFrame(key, Content)` + `PcfReactEntry` with `{ onRenderFrame }` | `class X extends PcfReactEntry<IInputs>` |
| The host's view (subgrid, home page) as the library's grid | `createPcfBoundDatasetFrame(key, onRender)` + `PcfBoundDatasetEntry` + `getPcfBoundDatasetGridParameters` | `class X extends PcfBoundDatasetEntry<IInputs>` |
| Views listed in a JSON binding (FetchXML or records), with view switcher, quick find, ribbon | `PcfVirtualDatasetEntry` with `{ onRender }`, or `{ frame: { component: createPcfVirtualDatasetFrame(key, onRender) } }` | `class X extends PcfVirtualDatasetEntry<IInputs>` |
| A Dataverse-style form from FormXml a script hands over | `PcfXrmFormEntry` + `Form.Xrm` | helper you call from your own `StandardControl` |
| One value (text, number, date…) bound to a column | a field control (`TextField`, `Decimal`, `DateTime`…) as the content | `class X extends PcfReactEntry<IInputs, IOutputs>` |

Every entry but `PcfXrmFormEntry` is a standard control (`control-type="standard"`) that mounts with `ReactDOM.render`: bundle `react`/`react-dom` 16.8–17 and `@fluentui/react` ≤ 8.121.5 into the PCF. The entries' parameters, manifest properties and recipes are in `references/pcf.md`.

## After the entry

What the entry renders is a React app: build it as `levels/react-app.md` says, except for the root, which the entry already renders. On top of that, the host gives you:

| Here | Read |
|---|---|
| The host's context: `props.context.parameters` for the bindings, `usePcfContext()` for a field control, with formatting in the user's culture | `references/pcf.md`, "The PCF context" |
| Records from Dataverse: `FetchXmlDataProvider` | `data-providers.md` |
| The host's theme, and labels from the PCF's resx files | `references/pcf.md`, "`PcfApp`"; `localization.md`, "Resx" |
| State the host keeps for the session | `references/pcf.md`, Pitfalls |
| Setup before the view opens, which may be async: `onConfigureControl` (bound), `onConfigureViews` (virtual) | `references/pcf.md` |
| A config script the maker writes against your PCF | `levels/client-script.md`, `dataset-pcf.md` |

## The path

1. Pick the entry from the table and write the manifest properties it reads (`references/pcf.md`, "Minimal usage" and "Dataset entries: manifest properties").
2. Draw in place, or in a frame when the host's CSS gets in the way.
3. Build the content as a React app.
4. Give the PCF resx files with the label keys, or its strings stay English.
5. Typecheck.

## Pitfalls

The full list is in `references/pcf.md`, Pitfalls. The ones that cost the most time:

- **Code at module level runs twice**: on the page and in each frame. Keep it to declarations.
- **A provider made on the page does not work in the frame**: create providers and records inside the frame's content.
- **`!!window.Xrm` is true in a test harness** once `createPcfHarnessMock` has installed its stand-in.
- **Two spellings of the web resource property**: the dataset entries read `ClientApiWebresourceName`, `PcfXrmFormEntry` reads `ClientApiWebResourceName`.
