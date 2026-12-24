# Script the ready-made Grid, VirtualDataset and Portal View

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers the script a shipped dataset PCF runs from a web resource: when it runs, what it gets, and what it can change.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

Read this to lock rows, colour them, check values, add buttons, or load data in the shipped grids, with JavaScript in a web resource. Set what a property can do there instead (renaming, grouping, totals, …): `talxis-frontend-packaged-pcf.md`. A script written for the old controls takes `{ dataset }`: `talxis-frontend-upgrade-packaged-pcf.md`.

## A complete script

A list of repairs. Finished ones are locked, late ones are red, a price over 5,000 needs a note before the record saves, and a button in the row and one in the bar mark repairs as done and save them. The groups by status, the sum of the price and the name *Promised by* come from the bindings.

The bindings, on `talxis_TALXIS.PCF.Grid` (where they stand: `talxis-frontend-packaged-pcf.md`, "A grid on a subgrid"):

```xml
<EnableEditing type="Enum" static="true">true</EnableEditing>
<Columns type="Multiple" static="true">[{"name":"contoso_status","grouping":{"isGrouped":true}},{"name":"contoso_price","aggregation":{"aggregationFunction":"sum"}},{"name":"contoso_duedate","displayName":"Promised by"}]</Columns>
<ClientApiWebresourceName type="SingleLine.Text" static="true">contoso_repairs.js</ClientApiWebresourceName>
<ClientApiFunctionName type="SingleLine.Text" static="true">Contoso.Repairs.onLoad</ClientApiFunctionName>
```

The web resource `contoso_repairs.js`:

```js
var Contoso = window.Contoso || {};
window.Contoso = Contoso;

Contoso.Repairs = (() => {
    //a choice's value is text
    const STATUS = { open: '1', done: '2' };
    const PRICE_LIMIT = 5000;

    //group rows and the totals row are records too
    const isRepair = record => record.getSummarizationType() === 'none';
    const isDone = record => record.getValue('contoso_status') === STATUS.done;
    const isLate = record => !isDone(record) && record.getValue('contoso_duedate')?.getTime?.() < new Date().setHours(0, 0, 0, 0);
    const needsNote = record => !isDone(record) && record.getValue('contoso_price') > PRICE_LIMIT && !record.getValue('contoso_note');

    const markDone = async (datasetControl, records) => {
        const results = await Promise.all(records.map(async record => {
            record.setValue('contoso_status', STATUS.done);
            const result = await record.save();
            if (!result.success) {
                //the row keeps showing why
                record.clearChanges();
            }
            return result;
        }));
        if (results.every(result => result.success)) {
            //moves the records to their new group
            await datasetControl.provider.refresh();
        }
    };

    const getSelected = provider => {
        const selectedIds = new Set(provider.getSelectedRecordIds());
        //in a grouped list each open group has a provider of its own
        return [provider, ...provider.getGroupedRecordDataProviders(true)]
            .flatMap(source => source.getRecords())
            .filter(record => isRepair(record) && selectedIds.has(record.getRecordId()));
    };

    const setupGrid = (datasetControl, grid) => {
        grid.modules.observe('editing', editing => {
            editing.locks.hooks.row.add((result, { record }) => {
                result.isLocked ||= isDone(record);
            });
        });
        grid.validation.hooks.result.add((result, { record, columnName }) => {
            if (columnName === 'contoso_note' && isRepair(record) && needsNote(record)) {
                result.error = true;
                result.errorMessage = 'Write a note: the price is over 5,000.';
            }
        });
        grid.cells.hooks.theme.add((builder, { record, row }) => {
            if (row === 'record' && isLate(record)) {
                builder.tint(grid.fluentTheme.palette.red);
            }
        });
        grid.cells.hooks.commands.add((result, { record, columnName, row }) => {
            if (row === 'record' && columnName === 'contoso_name' && !isDone(record)) {
                result.commands.push({ key: 'contoso.done', text: 'Done', iconName: 'CheckMark', onExecute: () => markDone(datasetControl, [record]) });
            }
        });
    };

    const onLoad = ({ datasetControl, config, setConfig }) => {
        datasetControl.controls.observe('grid', grid => setupGrid(datasetControl, grid));
        //the bar of a VirtualDataset and of the Portal
        datasetControl.ribbon.hooks.commands.add(commands => {
            const open = getSelected(datasetControl.provider).filter(record => !isDone(record));
            commands.unshift({ id: 'contoso.done', label: 'Done', icon: { name: 'CheckMark' }, disabled: open.length === 0, onExecute: () => markDone(datasetControl, open) });
        });
        setConfig(config);
    };

    return { onLoad };
})();
```

- **`setConfig` has to be called on every load, also when nothing changed.** The control waits for it. A script that throws first makes the control show the error.
- **In Power Apps the bar above a Grid is the host's**, so the button in the bar shows only in a VirtualDataset and in the Portal. Add it to the table's ribbon there, or use the row button.
- The control loads the web resource by itself; the form needs no library or event handler for it.
- After a change publish the web resource; the browser may keep the old one for one load.

## When the script runs

The function runs **on every load of the control**: the first one, a view switch, a save of *Edit columns*, a reload.

| Parameter | |
|---|---|
| `datasetControl` | The control that is loading. A new one each time: add hooks to this one, keep none from before |
| `controlId` | VirtualDataset only: `<bound column>.fieldControl`. For a bound Grid compare `config.view.id` (lower case, no braces) |
| `config` | `{ view, metadata }` of a Grid or Portal View, `{ views, metadata }` of a VirtualDataset: the bindings on the first load, what you last passed to `setConfig` later |
| `setConfig(config)` | Hands the setup over; the control loads once this is called |

| To reach | Use | There from |
|---|---|---|
| The grid | `datasetControl.controls.observe('grid', grid => …)` | each time a grid is drawn |
| The bar, view switcher, column editor | `datasetControl.ribbon`, `.viewSwitcher`, `.editColumns` | at once |
| The records, before the first page | `datasetControl.services.observe('provider', provider => …)` | when they start loading |
| The records, in a callback | `datasetControl.provider` | after the load; throws before |
| The open view | `datasetControl.getView()` | after the load |
| Messages above the grid | `datasetControl.notifications.add({ id, level: 'ERROR', text })`, `.remove(id)`. Levels: `ERROR`, `WARNING`, `INFO`. `text` is HTML: escape what comes from data or the server | at once |

Hooks change their first argument and return nothing. After data of your own changes, redraw with `grid.cells.render()`.

## Save what a script changes

| Call | Saves by itself | Returns |
|---|---|---|
| `grid.fields.get(record, name).setValue(value)` | Yes, with auto save on (the default), like the user's own edit | A promise of the result; `null` with auto save off |
| `record.setValue(name, value)`, then `await record.save()` | No: only `save()` does | A promise of the result |

The result is `{ recordId, success, fields, errors: [{ fieldName, message }] }`. Neither call throws. For several values, `setValue` each and `save()` once.

A refused save, by your validation or by the server, shows a red icon at the start of the row. A click on it opens *Your changes were not saved* with the column and the message. The value stays in the cell, unsaved, until it is corrected or you call `record.clearChanges()`. While a record has unsaved changes, sorting, paging and `provider.refresh()` ask whether to discard them.

Locks and rules hold for the user, not for code: a script can set a locked cell. A grouped column is always locked for the user.

## Read and set dates

`record.getValue(name)` of a date column is a `Date`, or `null`; it is text while what the user typed is not read as a date, such as `12/29/26`. Read it with `?.getTime?.()` and compare numbers, as `isLate` does. Set it with a `Date`:

```js
grid.fields.get(record, 'contoso_duedate').setValue(new Date(2026, 11, 24));
```

The control is drawn in another window than the script's, so `instanceof Date` is `false` for a date from a record. Months count from 0.

## Do a common thing

`grid` is the one from `controls.observe('grid', …)`. The second argument of a cell hook is `{ record, columnName, row, value, formattedValue }`; `row` is `'record'`, `'group'` or `'total'`.

| To | Do |
|---|---|
| Rename, group, total, hide a column | No script: `Columns`, see `talxis-frontend-packaged-pcf.md`, "Do a common thing". When it depends on something: "Change the setup" below |
| Mark a row red | `grid.cells.hooks.theme.add((builder, { record, row }) => { if (row === 'record' && isLate(record)) builder.tint(grid.fluentTheme.palette.red) })` |
| Mark one cell | The same with `columnName === '…'`, and `builder.tint(hue, 'strong')`, or `'solid'` to fill it. Other hues: `palette.green`, `.yellow`, `.themePrimary` |
| Lock a row, a cell, a column | `editing.locks.hooks.row`, `.cell`, `.column`, inside `grid.modules.observe('editing', …)` |
| Refuse a value | `grid.validation.hooks.result`, as above. The message shows in the cell, and the record does not save |
| Require a value only when another one is over a limit | As `needsNote` above, with your own message. For the standard message: `record.expressions.setRequiredLevelExpression('contoso_note', () => record.getValue('contoso_price') > 5000 ? 'required' : 'none')` in `onRecordLoaded` (below) |
| Put a button into the row | `grid.cells.hooks.commands`; it shows while the row is hovered, focused or selected. `iconOnly: true` hides the text, `commands: […]` makes a menu, `result.overflowCommands` go under the dots |
| Put buttons into a column of their own | `grid.columns.hooks.definitions.add(columnDefs => { columnDefs.push(grid.columns.createUnboundColDef({ colId: 'actions', initialWidth: 200 })) })`, then `grid.cells.hooks.commands` for `columnName === 'actions'`. Shown on the row the user is at; for always see "Draw a cell yourself" |
| Change the ribbon's buttons in the rows | `grid.cells.hooks.commands` for `columnName === 'inlineRibbon'`: change `result.commands` |
| Open something else than the record | `grid.hooks.openRecord.add(request => { request.isHandled = true; openPanel(request.reference) })`. The usual way, later: `datasetControl.provider.openDatasetItem(request.reference)` |
| Add an icon or a parameter to a cell | `grid.cells.hooks.control.add((result, { columnName }) => { if (columnName === 'contoso_phone') result.control.parameters.PrefixIcon = { raw: { iconName: 'Phone' } } })` |
| Draw or edit a cell with a PCF | The same hook: `result.control.name = 'talxis_TALXIS.PCF.ColorPicker'`; `takesInput` in its second argument is `true` for the editor |
| Set a row's height | `grid.rows.hooks.height.add((result, { record }) => { result.height = 80 })` |
| Limit the selection | `grid.modules.observe('rowSelection', rowSelection => rowSelection.hooks.selectRecords.add(selection => { selection.recordIds = selection.recordIds.slice(0, 10) }))` |
| Add a command to the view switcher | `datasetControl.viewSwitcher.hooks.commands.add(commands => { commands.push({ key: 'help', text: 'About these views', iconName: 'Help', onExecute: () => openHelp() }) })` |

A script cannot hand the grid a React component: the grid has a React of its own. Draw with plain DOM, as below, or build a PCF: `talxis-frontend-pcf-dataset.md`. More on each hook: `talxis-frontend-grid-customize.md`.

## Draw a cell yourself

For buttons that always show, or two lines in a cell:

```js
//an AG Grid cell renderer made of plain DOM
const createRenderer = (grid, draw) => class {
    init(params) {
        //the grid's document, not the script's
        this.element = params.eGridCell.ownerDocument.createElement('div');
        this.element.style.cssText = 'display:flex;align-items:center;gap:8px;height:100%;padding:0 9px;line-height:18px';
        this.refresh(params);
    }

    getGui() {
        return this.element;
    }

    refresh({ data: record, node, colDef, eGridCell }) {
        this.element.replaceChildren();
        //group rows and the totals row stay empty
        if (!node.rowPinned && record?.getSummarizationType() === 'none') {
            const theme = grid.cells.createCell({ record, node, colDef, element: eGridCell }).getTheme().get();
            eGridCell.style.backgroundColor = theme.semanticColors.bodyBackground;
            draw(this.element, record);
        }
        return true;
    }
};

const setupGrid = grid => {
    const saving = new Set();
    const redraw = () => grid.services.find('gridApi')?.refreshCells({ force: true, columns: ['actions'] });

    const finish = async record => {
        saving.add(record.getRecordId());
        redraw();
        record.setValue('contoso_status', '2');
        if (!(await record.save()).success) {
            //the row keeps showing why
            record.clearChanges();
        }
        saving.delete(record.getRecordId());
        redraw();
    };

    const drawButton = (element, record) => {
        if (record.getValue('contoso_status') === '2') {
            return;
        }
        const button = element.appendChild(element.ownerDocument.createElement('button'));
        button.textContent = 'Done';
        button.disabled = saving.has(record.getRecordId());
        button.style.cssText = `font:inherit;padding:4px 12px;border:1px solid;border-radius:2px;background:none;color:${grid.fluentTheme.palette.themePrimary}`;
        button.addEventListener('click', () => finish(record));
    };

    grid.columns.hooks.definitions.add(columnDefs => {
        columnDefs.push(grid.columns.createUnboundColDef({
            colId: 'actions',
            initialWidth: 120,
            cellRenderer: createRenderer(grid, drawButton),
            //a click does not open the row
            cellRendererParams: { suppressMouseEventHandling: () => true },
        }));
    });
};
```

- For a column of the view set `columnDef.cellRenderer` in the same hook, and `columnDef.cellRendererSelector = undefined`. Two lines need a `RowHeight` of about 56.
- **A grid nobody types in still needs `EnableEditing`** when its buttons save: without it a refused save shows no icon. Set `columnDef.editable = false` on every column.
- **To ask for a value**, such as a new date, open a small form of the record as a dialog: `await Xrm.Navigation.navigateTo({ pageType: 'entityrecord', entityName, entityId, formId }, { target: 2, width: { value: 400, unit: 'px' } })`, then `grid.provider.refresh()`. The form saves and shows a refusal.
- **Never put a dialog or other UI into the script's own `document`.** On a form it is in a hidden frame of 0 by 0 pixels: nobody sees a `<dialog>` opened there and code that awaits it never continues. Draw a cell in its `ownerDocument`; ask for a value as above.

## Rules for each record, and events

```js
datasetControl.services.observe('provider', provider => {
    provider.addEventListener('onRecordLoaded', record => {
        if (record.getSummarizationType() !== 'none') {
            return;
        }
        record.expressions.setValueExpression('contoso_total', () => (record.getValue('contoso_price') ?? 0) + (record.getValue('contoso_tax') ?? 0));
        record.expressions.setRequiredLevelExpression('contoso_note', () => record.getValue('contoso_price') > 5000 ? 'required' : 'none');
    });
    provider.addEventListener('onAfterRecordSaved', result => console.log(result.recordId, result.success));
});
```

- One listener on this provider sees every record, those in groups too. A reload clears a record's expressions, so set them here.
- `contoso_total` here is a column the table does not have; see "Change the setup". All expressions: `talxis-frontend-records.md`, "Rules for each record".
- `setValidationExpression` works too, until something adds a `grid.validation.hooks.result`: that hook then takes its place on every column.
- Events: `onNewDataLoaded`, `onRecordLoaded`, `onRecordColumnValueChanged(record, columnName, newValue)`, `onRecordsSelected(ids)`, `onBeforeRecordSaved(record)`, `onAfterRecordSaved(result)`, `onAfterSaved(results)`. With auto save on, the last three run after every cell: open no dialog from them.

## Change the setup

What a binding would set, a script can set in `config`, before `setConfig`:

```js
const TOTAL = { name: 'contoso_total', displayName: 'Total', dataType: 'Decimal', isVirtual: true, metadata: { IsValidForUpdate: false } };

const onLoad = ({ config, setConfig }) => {
    const { view } = config;
    //the config may be your own from the load before
    const columns = view.columns.some(column => column.name === TOTAL.name) ? view.columns : [...view.columns, TOTAL];
    setConfig({
        ...config,
        view: {
            ...view,
            columns: columns.map(column => column.name === 'contoso_duedate' ? { ...column, displayName: 'Promised by' } : column),
            control: { ...view.control, parameters: { ...view.control?.parameters, enableOptionSetColors: true } },
        },
    });
};
```

- On a VirtualDataset do the same to each of `config.views`. There `columns` holds only what the binding lists.
- **It must give the same result when it is applied twice.** Add a column only when it is not there.
- Keep `control.parameters` when you change it: the control's licence key is in there.
- The keys: `talxis-frontend-packaged-pcf.md`, "Set up the grid". `{{t 'key'}}` works in the columns here as well. For texts you show yourself read the language from `Xrm.Utility.getGlobalContext().userSettings.languageId`.
- **What the user changed wins** on later loads: columns, sorting, filters, search and page come back as they were left.

### Show only the records of the open form

A VirtualDataset reads the whole table. Put a condition for the parent into the FetchXML of each view in `Views`, with an id that matches nothing, and fill in the open record on every load:

```js
const PARENT = /(attribute='contoso_accountid' operator='eq' value=')[^']*/;

const onLoad = ({ config, setConfig }) => {
    const { entityId } = Xrm.Utility.getPageContext().input;
    setConfig({ ...config, views: config.views.map(view => ({ ...view, dataSource: view.dataSource.replace(PARENT, `$1${entityId}`) })) });
};
```

The expression matches any id, because after a reload `config` is the one your script set before. The id is read when the control loads: check that the list changes when the form moves straight on to the next record. A bound Grid on a subgrid is filtered by the host.

### Load records from an API

In a VirtualDataset with `DataProvider` `Memory`:

```js
const onLoad = async ({ config, setConfig, datasetControl }) => {
    let deals = [];
    try {
        deals = await (await fetch('/api/deals')).json();
    }
    catch (error) {
        datasetControl.notifications.add({ id: 'contoso.load', level: 'ERROR', text: `The deals could not be loaded: ${error.message}` });
    }
    const [view] = config.views;
    setConfig({ metadata: { PrimaryIdAttribute: 'id' }, views: [{ ...view, id: 'deals', name: 'Deals', dataSource: deals, columns: [{ name: 'name', displayName: 'Deal', dataType: 'SingleLine.Text' }] }] });
};
```

Bind `Views` to a starter such as `[{ "id": "deals" }]`: the control puts its licence key on the views of the binding only.

## Fill a column with data that arrives later

`contoso_info` is a column with `isVirtual`. Values load once for each page; the cells show as loading until then:

```js
const addInfo = (datasetControl, loadInfo) => {
    const values = new Map();
    let pending = [];
    const loadPending = async () => {
        const records = pending;
        pending = [];
        const results = await loadInfo(records.map(record => record.getRecordId()));
        records.forEach((record, index) => values.set(record.getRecordId(), results[index]));
        datasetControl.controls.find('grid')?.cells.render({ columnNames: ['contoso_info'] });
    };
    datasetControl.services.observe('provider', provider => provider.addEventListener('onRecordLoaded', record => {
        if (record.getSummarizationType() !== 'none') {
            return;
        }
        record.expressions.setValueExpression('contoso_info', () => values.get(record.getRecordId()) ?? null);
        //a page hands over its records one after another
        if (pending.push(record) === 1) {
            setTimeout(loadPending);
        }
    }));
    datasetControl.controls.observe('grid', grid => grid.cells.hooks.loading.add((result, { record, columnName, row }) => {
        result.isLoading ||= columnName === 'contoso_info' && row === 'record' && !values.has(record.getRecordId());
    }));
};
```

## Write it in TypeScript

A script project that a bundler turns into the web resource can take the library's types. Install them together, or npm refuses:

```bash
npm install -D -E @talxis/frontend @fluentui/react@8.121.5 react@17 react-dom@17 @types/react@17 @types/react-dom@17
```

```ts
import type { IGrid, IPcfBoundDatasetConfig, IPcfDatasetScriptParameters } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'

const isDone = (record: IRecord) => record.getValue('contoso_status') === '2'

const setupGrid = (grid: IGrid) => {
    grid.modules.observe('editing', editing => {
        editing.locks.hooks.row.add((result, { record }) => {
            result.isLocked ||= isDone(record)
        })
    })
}

export const onLoad = ({ datasetControl, config, setConfig }: IPcfDatasetScriptParameters<IPcfBoundDatasetConfig>) => {
    datasetControl.controls.observe('grid', setupGrid)
    setConfig(config)
}
```

- **Import types only**, always with `import type`. A real import puts a second copy of the library into the web resource, which knows nothing of the grid on the page.
- `IRecord`, `IColumn` and `IDataProvider` come from `@talxis/frontend/data`. Do not install `@talxis/client-libraries`.
- For a VirtualDataset the config is `IPcfVirtualDatasetConfig`.
- `ClientApiFunctionName` starts with the global name of the bundle: with `name: 'Contoso'` for a UMD bundle and `export * as Repairs from './repairs'` in its entry file it is `Contoso.Repairs.onLoad`.
- Rollup only warns about type errors. Run `npx tsc --noEmit`. For `flatMap` and other newer methods set `"lib": ["ES2022", "DOM"]` in `tsconfig.json`.

## Try it without Power Apps

Run the script on records in memory, in the PCF test harness. It needs a small control project that is never shipped. Create it as in `talxis-frontend-pcf.md`, "A field control, from an empty folder to a build", named `ScriptTest`, and put the script beside its `package.json`: in the control's folder the build's ESLint refuses it. The properties in `ControlManifest.Input.xml`:

```xml
<property name="bindingField" display-name-key="BindingField" of-type="SingleLine.Text" usage="bound" required="true" />
<property name="DataProvider" display-name-key="DataProvider" of-type="Enum" usage="input" required="true">
  <value name="Memory" display-name-key="Memory" default="true">Memory</value>
  <value name="FetchXml" display-name-key="FetchXml">FetchXml</value>
</property>
<property name="Height" display-name-key="Height" of-type="SingleLine.Text" usage="input" required="false" />
<property name="ClientApiWebresourceName" display-name-key="ClientApiWebresourceName" of-type="SingleLine.Text" usage="input" required="false" />
<property name="ClientApiFunctionName" display-name-key="ClientApiFunctionName" of-type="SingleLine.Text" usage="input" required="false" />
```

`ScriptTest/index.ts`; the view stands for what the bindings and the host would give:

```ts
import * as React from 'react'
import { createPcfVirtualDatasetMock, PcfDatasetGrid, PcfVirtualDatasetEntry, PcfVirtualDatasetLayout } from '@talxis/frontend'
import type { IPcfBoundDatasetConfig, IPcfDatasetScriptParameters, IPcfDatasetView, IPcfVirtualDatasetConfig } from '@talxis/frontend'
import type { IInputs } from './generated/ManifestTypes'
import '../contoso_repairs.js'

const VIEW: IPcfDatasetView = {
    id: 'test',
    name: 'Repairs',
    dataSource: [
        { id: 'r1', contoso_name: 'Coffee machine', contoso_status: 1, contoso_duedate: '2026-01-12', contoso_price: 7200, contoso_note: null },
        { id: 'r2', contoso_name: 'Lift, building B', contoso_status: 1, contoso_duedate: '2030-05-02', contoso_price: 900, contoso_note: null },
        { id: 'r3', contoso_name: 'Front door', contoso_status: 2, contoso_duedate: '2026-01-05', contoso_price: 300, contoso_note: null },
    ],
    columns: [
        { name: 'contoso_name', displayName: 'Name', dataType: 'SingleLine.Text' },
        { name: 'contoso_status', displayName: 'Status', dataType: 'OptionSet', grouping: { isGrouped: true }, metadata: { OptionSet: [{ Value: 1, Label: 'Open', Color: '#0078d4' }, { Value: 2, Label: 'Done', Color: '#107c10' }] } },
        { name: 'contoso_duedate', displayName: 'Promised by', dataType: 'DateAndTime.DateOnly', metadata: { Behavior: 2 } },
        { name: 'contoso_price', displayName: 'Price', dataType: 'Decimal', aggregation: { aggregationFunction: 'sum' } },
        { name: 'contoso_note', displayName: 'Note', dataType: 'SingleLine.Text' },
    ],
    control: { name: 'grid', parameters: { enableEditing: true, grouping: { defaultExpandedLevel: 0 } } },
}

declare const Contoso: { Repairs: { onLoad: (parameters: IPcfDatasetScriptParameters<IPcfBoundDatasetConfig>) => void } }

//hands the script the config a bound Grid would
const onLoadConfig = ({ datasetControl, setConfig }: IPcfDatasetScriptParameters<IPcfVirtualDatasetConfig>) => Contoso.Repairs.onLoad({
    datasetControl,
    config: { view: VIEW, metadata: { LogicalName: 'contoso_repair', PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'contoso_name' } },
    setConfig: ({ view, metadata }) => setConfig({ metadata, views: [{ ...VIEW, ...view }] }),
})

export class ScriptTest extends PcfVirtualDatasetEntry<IInputs> {
    constructor() {
        super({
            onRender: props => React.createElement(PcfVirtualDatasetLayout, props, React.createElement(PcfDatasetGrid)),
            mock: createPcfVirtualDatasetMock({ onLoadConfig }),
        })
    }
}
```

`npm start` shows the list with the script's locks, colours, rules and buttons, and saves into memory. Nothing of Dataverse or of the host is there: no ribbon buttons, no lookups, no `Xrm.WebApi`.

## When it does not behave

- **The placeholder rows never go away.** A path through your function does not call `setConfig`.
- **The control shows an error instead of records.** The function threw, or `ClientApiFunctionName` is not found from `window`. Set the global by `window.… =`; a `const` at the top of a file is not on `window`.
- **`datasetControl.provider` throws.** The control has not loaded; use `services.observe('provider', …)`.
- **A hook runs for groups and totals and fails.** Check `row === 'record'`, or `record.getSummarizationType() === 'none'`.
- **A value is always different from what you compare.** A choice is text (`'2'`), a yes/no `'1'` or `'0'`, a lookup an array.
- **A column the script reads is empty.** It is not loaded: add it in `Columns`, hidden if need be.
- **Sorting or a filter the script sets is gone after a reload.** The control put back what the user left.
