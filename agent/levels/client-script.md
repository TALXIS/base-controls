# Level 4: setting up and scripting a PCF

Using a PCF built on the library in a model-driven app or the Portal: the shipped Grid, VirtualDataset and the Portal's View, or a PCF of your own on a dataset entry or `PcfXrmFormEntry`. Nothing of yours is compiled into the PCF: you change it through its bindings on a form or view, and through a web resource script. The PCF calls the script through `Xrm.Utility.executeFunction` and hands it what it exposes: a dataset entry the control's runtime and `setConfig`, `PcfXrmFormEntry` `{ setConfig }` and later `{ formContext }`.

The full reference is `dataset-pcf.md`: bindings per host, views, columns, texts, the config script and its recipes. This file is where to start and what to check.

## Configuring a shipped PCF

Most setups need only bindings. Find the control, then set what it reads:

- Which control it is, and where a home page's or a subgrid's settings are kept: `dataset-pcf.md`, "Which control you are looking at".
- Grid and the Portal's View: "Bindings" and "What the Portal adds".
- VirtualDataset: its views in the `Views` binding, "Views (VirtualDataset)".
- Column settings and texts: "Columns: what goes where" and "Texts".

Write a script only for what no binding does.

## What a script can and cannot do

| Can | Cannot |
|---|---|
| Set the views, columns, metadata and texts before the control loads: bindings, and the `config` passed to `setConfig` | Draw React: no components, slots or `onRender`. The grid has its own React, in a frame in Grid and VirtualDataset |
| Add hooks to the runtime it is handed: ribbon, view switcher and edit columns commands, the grid's cell, row and column hooks | Keep a runtime, provider or grid from an earlier load |
| Shape the provider: page size, sorting, filters, events, record expressions, the `onRecordSave` interceptor | Replace the provider, or change how a record opens through its `onOpenDatasetItem`: use `grid.hooks.openRecord` |
| Draw or edit a cell with another PCF, through `cells.hooks.control` | Change what the host draws: in Power Apps the bar, view switcher and search above a Grid are the host's |
| Hand `PcfXrmFormEntry` its FormXml, columns, data and save, and add `formContext` handlers | |

When none of this does what the user wants, the answer is a PCF of its own (`levels/pcf.md`), not a bigger script.

## Extension points, cheapest first

1. **Bindings** on the form or view (`dataset-pcf.md`, "Bindings").
2. **The config**: views, columns, `control.parameters`, metadata, `{{t 'key'}}` texts, passed to `setConfig` (`dataset-pcf.md`, "Change the setup" and "Texts").
3. **Hooks on the runtime** (`dataset-pcf.md`, "When things exist", "Rows and cells", "Ribbon and row buttons", "View switcher and Edit columns"). A hook not listed there is in `grid.md`, Hooks.
4. **The provider**: events, record expressions, interceptors (`dataset-pcf.md`, "Query, records and saving"; `data-providers.md`, Events).
5. **A PCF in a cell**, for a look no hook can give (`dataset-pcf.md`, "Rows and cells").

For `PcfXrmFormEntry`: `setConfig` and its inputs are in `references/pcf.md`, "`PcfXrmFormEntry`", and the `formContext` in `form.md`, "`Form.Xrm.Root`".

## The script's shape

```js
async function onDatasetControlInitialized({ datasetControl, controlId, config, setConfig }) {
    try {
        //hooks and listeners on the control you were handed
        datasetControl.controls.observe('grid', grid => { /* … */ });
        datasetControl.services.observe('provider', provider => { /* … */ });
    }
    catch (error) {
        console.error(error);
    }
    //on every load, also when nothing changed
    setConfig(config);
}
```

## Check before you hand it over

Each is explained in `dataset-pcf.md`, "The config script" and "When it does not behave", unless it says otherwise.

- `setConfig` runs on every load, also when nothing changed. A function that returns without it leaves the skeleton for good; one that throws shows the load error.
- The function runs on every load: hooks go on the `datasetControl` it was handed, never on one kept from before.
- After a view switch, *Edit columns* or a reload, the columns, sorting, filters, search and page the control kept win over the script's.
- A changed view keeps `view.control.parameters`: it carries the AG Grid key.
- `datasetControl.provider` throws before the load: reach the provider with `services.observe('provider', …)`.
- Record expressions go in `onRecordLoaded`: a reload clears them.
- In a grouped list each group has a provider of its own, which does not inherit interceptors (`dataset-pcf.md`, "Query, records and saving").
- When the PCF draws in a frame, as Grid and VirtualDataset do, its values come from another window, and what the script puts in `config` from the page's: test a date with `Object.prototype.toString.call(value) === '[object Date]'` and an array with `Array.isArray`, never with `instanceof`.
- `{{t 'key'}}` is not read in `colDefs`, `GridColumns`, `data` or `dataSource`.
- With auto save on, `onAfterSaved` runs after every edited cell: open no dialog from it.
- A view's settings edited through the Web API need all three form factors changed and the table published; an open browser keeps the old ones for one more load (`dataset-pcf.md`, top).
- `Xrm.Utility.executeFunction` is not in the documented client API: the script runs only in hosts that provide it, Power Apps and the Portal.

## Coming from 1.x

An old setup shows in the solution: version `0.0.x` of `talxis_TALXIS.PCF.Grid` or `…VirtualDataset` in `customcontrols`, the data-sets `Grid` and `RibbonGroupingDataset`, VirtualDataset's `Data` and `Columns`, or a script taking `{ dataset }` (`migration/dataset-pcf.md`, "Which version is there"). The new controls do not read it. Nothing is installed or imported, so skip the steps of `migration.md` and follow the workflow of `migration/dataset-pcf.md`:

- Bindings: "Defaults that changed", "Grid: bindings", "VirtualDataset: bindings", "The Portal's View: bindings", "Columns".
- Scripts: "Scripts", "Script recipes", "PCFs used in cells".
- Then its "Checklist", next to the old environment.
