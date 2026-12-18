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

## Bindings and setup

The manifest declares the bindings and the entry reads them by exact name. You declare them and wire them in; makers fill them in on a form or view, which is level 4 (`levels/client-script.md`; `dataset-pcf.md`, "Bindings"). Every property, its type and its default, which defaults to declare and manifest fragments to copy are in `references/pcf.md`, "Dataset entries: manifest properties"; the shipped Grid and VirtualDataset are not in the package.

**Every entry: `Height`**, `SingleLine.Text`, optional. It sizes the entry's container, in place or in a frame, and reaches the content as `props.height`:

- `'400px'` or any CSS height: fixed.
- `'100%'`: fills a box with a height of its own, such as a tab with *Expand to full tab*. A plain form section has no height, so a grid there shrinks to its minimum.
- Unset: the content sets the height; a dataset grid grows with its rows up to 15, then scrolls. A bound PCF on a Power Apps home page fills the page.
- `getHeight(context)` on `PcfReactEntry` replaces the rule. `PcfXrmFormEntry` only pads its container for `'100%'`.

**Bound**, a grid over the host's view like Grid and the Portal's View (`PcfBoundDatasetEntry`):

| Declare | Read by | Becomes |
|---|---|---|
| `<data-set name="Dataset">`, with `cds-data-set-options` | the entry | The view: query, columns, paging, selection, commands. The options turn on the host's command bar, view switcher and search |
| `<data-set name="CommandRecords">`, optional | the entry | Host commands on rows outside the host's page |
| `Columns`, `GroupingType` | the entry | The view's `columns` and `grouping` |
| `EnableEditColumns`, `EnablePagination`, `EnablePageSizeSwitcher`, `EnableRecordCount` | the entry in Power Apps, the Portal itself in the Portal | The view's `parameters`: Edit columns and the footer |
| The grid flags, `SelectableRows`, `RowHeight`, `DefaultExpandedGroupLevel`, `LicenseKey`, `InlineRibbonButtonIds`, `GridColumns` (`IPcfBoundDatasetGridInputs`) | `getPcfBoundDatasetGridParameters`, in your `onConfigureControl` | The view's `control.parameters` |

Type the class with both input sets, or with the generated `IInputs` that declares them, and return the grid's parameters from `onConfigureControl`, your defaults before the bindings: `onConfigureControl: context => ({ parameters: { licenseKey, ...getPcfBoundDatasetGridParameters(context.parameters) } })`. Without that call the grid rows are declared and never read, so `InlineRibbonButtonIds` draws no row buttons. Recipe: `references/pcf.md`, "To ship the grid over the host's view".

**Virtual**, views from JSON like VirtualDataset (`PcfVirtualDatasetEntry`):

- One `usage="bound"` property, such as a text column: the host needs it to place the PCF on a form, and the entry never reads it.
- `DataProvider`, an `Enum` of `Memory` and `FetchXml` for every view; required by the entry's inputs, `Memory` when empty.
- `Views`, `Multiple`: JSON `IPcfDatasetView[]`. There are no `Enable…` properties: each view carries its grid setup in `control.parameters` and its parts in `parameters`.
- `onConfigureViews(views)` gets the parsed `Views` before the script, on the first mount: give each view your defaults there, such as a `licenseKey`. Recipe: `references/pcf.md`, "To ship views from JSON with their own header".

**Both kinds** read `EntityMetadata` and `Translations` (`Multiple`, JSON) and the script pair `ClientApiWebresourceName` and `ClientApiFunctionName` (`SingleLine.Text`). The script runs after `onConfigureControl` or `onConfigureViews` and may change everything they returned (`references/pcf.md`, "The config script").

## After the entry

What the entry renders is a React app: build it as `levels/react-app.md` says, except for the root, which the entry already renders. On top of that, the host gives you:

| Here | Read |
|---|---|
| The host's context: `props.context.parameters` for your own bindings, `usePcfContext()` for a field control, with formatting in the user's culture | `references/pcf.md`, "The PCF context" |
| Records from Dataverse: `FetchXmlDataProvider` | `data-providers.md` |
| The host's theme, and labels from the PCF's resx files | `references/pcf.md`, "`PcfApp`"; `localization.md`, "Resx" |
| State the host keeps for the session | `references/pcf.md`, Pitfalls |
| Setup before the view opens, which may be async: `onConfigureControl` (bound), `onConfigureViews` (virtual) | `references/pcf.md` |
| A config script the maker writes against your PCF | `levels/client-script.md`, `dataset-pcf.md` |

## The path

1. Pick the entry from the table and declare the bindings it reads ("Bindings and setup"; `references/pcf.md`, "Minimal usage" and "Dataset entries: manifest properties"). A bound grid wires its grid bindings in `onConfigureControl`.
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

## Coming from 1.x

The content migrates as at level 1 (`migration.md`). The startup moves to an entry too:

- `PcfContextProvider` and `ThemeWrapper` in `updateView`: `migration/core.md`, Recipe 1.
- `DatasetAdapter` or `VirtualDatasetAdapter` with `DatasetControl` and `Grid`: `migration/dataset.md`, Recipe 1, and `migration/core.md`, Recipe 6.
- `PcfXrmFormAdapter`: `migration/form.md`, Recipe 8.

The forms, views and scripts that use the PCF are level 4 (`levels/client-script.md`, "Coming from 1.x").
