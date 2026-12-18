# Configuring and scripting the grid PCFs

The library's grid ships as three finished PCF controls. A maker sets them up with bindings and, where a binding is not enough, with a script in a web resource. Nothing is compiled. Read this file to configure one, write its script, or find out why it behaves as it does. To build a PCF of your own on the same entries, read `pcf.md`; to move an older version's setup over, `migration/dataset-pcf.md`.

## Which control you are looking at

| | Grid | VirtualDataset | View |
|---|---|---|---|
| Where | Power Apps: home page (a table's list) or subgrid | Power Apps or Portal, on a form, bound to a text column | TALXIS Portal: every list and subgrid |
| PCF | `TALXIS.PCF.Grid` | `TALXIS.PCF.VirtualDataset` | `View`, part of the Portal |
| Records come from | The view the host has open | Its own `Views` binding: FetchXML or JSON records | The view the Portal has open |
| View switcher, search, command bar | Power Apps draws them; the control cannot | The control draws them, per view | The Portal draws them around the control |
| Edit columns | Off; for a subgrid turn on `EnableEditColumns` | Per view: `parameters.enableEditColumns` | `EnableEditColumns` |
| Paging, page size, record count | The control, from bindings | The control, per view | The Portal, from bindings |
| Row buttons from the ribbon (`InlineRibbonButtonIds`) | Yes | No: add cell commands in a script | Yes, from the Portal's ribbon |
| The script gets | `config.view` | `config.views` | `config.view` |
| Entry class | `PcfBoundDatasetEntry` | `PcfVirtualDatasetEntry` | `PcfBoundDatasetEntry` |

Grid and View are **bound**: one view, the host's, and you change how it looks. VirtualDataset is **virtual**: you write the views. Below, "bound" and "virtual" mean these.

Two places hold the settings of a home page in Power Apps and the Portal: the view's own custom control (`savedquery.layoutxml`, `<controlDescriptions>`, one `<customControl>` per form factor 0, 1, 2), or the table's default control (`customcontroldefaultconfigs`). A subgrid's are in the form's `formxml`, in the `<controlDescription forControl="…">` of that control, again once per form factor. When you edit either through the Web API, change all three form factors and publish the table (`PublishXml`). A browser that had the view open keeps the old settings for one more load.

## Bindings

Property names are exact. `Enum` flags hold `true` or `false` as text. "Unset" is what happens when the maker leaves the binding empty.

| Property | Controls | Unset | Meaning |
|---|---|---|---|
| `Views` | virtual | no views | JSON `IPcfDatasetView[]` (below) |
| `DataProvider` | virtual | `Memory` | `Memory` (JSON records) or `FetchXml`, for every view of the control |
| `Dataset` | bound | — | The host's `<data-set>` |
| `CommandRecords` | Grid | commands cover the loaded page only | A second `<data-set>` on the same table, in a view **without filters**. Grouping, infinite selection and row buttons need it to run host commands on rows outside the host's page |
| `Columns` | bound | the host's columns | JSON array of columns laid over the host's by `name`; new names are added at the end |
| `GridColumns` | bound | — | JSON array of grid column definitions, laid by `colId` over how the grid draws its columns (`colDefs` in a virtual view) |
| `EntityMetadata` | all | — | JSON laid over the table's metadata. For `Memory`, `PrimaryIdAttribute` is required, and `QuickFindColumns` lists the columns search reads (the primary column when unset) |
| `Translations` | all | — | JSON texts for `{{t 'key'}}` |
| `Height` | all | 15 rows, then a scrollbar; a Power Apps home page fills the page | `'500px'`, or `'100%'` to fill the section. `'100%'` needs the tab's *Expand to full tab*: a normal section has no height of its own, so the grid shrinks to about one row |
| `ClientApiWebresourceName`, `ClientApiFunctionName` | all | no script | The config script; the function needs the web resource |
| `EnableEditing` | bound | off | Cell editing |
| `EnableAutoSave` | bound | **on** | Saves a record as soon as a cell changes. `false` gathers changes until the user saves |
| `EnableSorting`, `EnableFiltering`, `EnableZebra`, `EnableNavigation` | bound | on | `EnableNavigation`: links open the record, and with editing off a double click does too |
| `EnableOptionSetColors` | bound | off | Choices drawn in their colours |
| `SelectableRows` | bound | **`multiple`** | `none`, `single` or `multiple` |
| `EnableGrouping`, `EnableAggregation` | bound | off | The user's *Group by* and *Totals* in the column menu. Groups and totals set on a column show either way |
| `GroupingType` | bound | `nested` | `nested`: a level per grouped column; `flat`: one level per combination |
| `EnableGroupedColumnsPinning` | bound | on | |
| `DefaultExpandedGroupLevel` | bound | `-1` (all closed) | `0` opens the first level, `1` the first two |
| `EnableCellRangeSelection`, `EnableClipboard`, `EnableFillHandle` | bound | off | The fill handle turns range selection on, and shows only with editing |
| `RowHeight` | bound | `42` | Pixels |
| `InlineRibbonButtonIds` | bound | no row buttons | Comma-separated `commandButtonId`s of the host's ribbon |
| `EnableEditColumns` | bound | off | |
| `EnablePagination`, `EnablePageSizeSwitcher`, `EnableRecordCount` | bound | on | With all three off there is no footer |
| `LicenseKey` | Grid | the key built into the control | AG Grid Enterprise key. An expired key here **replaces** the built-in one and draws a watermark |

A virtual control has none of the `Enable…` properties: each view carries its own in `control.parameters` and `parameters`.

### What the Portal adds

The Portal merges its sources, the later one winning. On a list page: the Portal's defaults, the view's own custom control in `layoutxml`, the URL's `data`. On a subgrid: the view's own custom control, then the subgrid's bindings on the form. It also reads, beside the table above:

| Property | Unset | Meaning |
|---|---|---|
| `DisplayCommandBar`, `EnableViewPicker`, `EnableQuickFind` | the data-set's UI options, then the manifest's `cds-data-set-options` | The command bar, view switcher and search |
| `EnableUserQueries` | off | The user's personal views |
| `ViewId`, `ViewIds` | the table's views | The view to open, and the ones offered |
| `RecordsPerPage` | the Portal's default | Page size |
| `RelationshipName` | — | A related subgrid; filters by the form's record |

The Portal does not fill in a manifest's default values, so an unset binding means the "Unset" column above. A view whose layout names another PCF draws that PCF; a PCF built on `PcfBoundDatasetEntry` gets the same script and bindings, drawn in its frame or in place, any other just gets the records. One built before `createPcfBoundDatasetFrame` fails with *Cannot read properties of undefined (reading 'getQuery')*: rebuild it. `TALXIS.PCF.Grid` is never loaded: the Portal draws its own View in its place.

## Views (VirtualDataset)

```json
[{
  "id": "open",
  "name": "{{t 'views.open'}}",
  "group": { "id": "sales", "name": "Sales" },
  "dataSource": "<fetch><entity name='opportunity'><attribute name='name'/><attribute name='estimatedvalue'/></entity></fetch>",
  "columns": [{ "name": "estimatedvalue", "displayName": "{{ displayName }} (CZK)" }],
  "grouping": { "type": "nested" },
  "control": { "name": "grid", "parameters": { "enableEditing": true, "enableAutoSave": false, "grouping": {}, "aggregation": {} } },
  "parameters": { "enableViewSwitcher": true, "enableEditColumns": true }
}]
```

- `id`: unique in the control; state is kept by it. `name`, `group` are shown in the view switcher.
- `dataSource`: a FetchXML string, or an array of records for `Memory`. With `savedqueryid` on `<fetch>`, the saved view's layout gives the columns. Without it only the columns you list in `columns` show; the FetchXML's other attributes load hidden. Page size is the FetchXML's `count`. A `Memory` record writes a lookup as Dataverse does (`_owner_value`, `_owner_value@Microsoft.Dynamics.CRM.lookuplogicalname`, `_owner_value@OData.Community.Display.V1.FormattedValue`); the other types are in `data-providers.md`.
- `columns`: laid over those by `name`, the rest are added. For `Memory` they are the columns, so each needs `name`, `displayName`, `dataType`. *Edit columns* then offers every column listed in any of the control's views, also those with `isHidden: true`.
- `parameters`: which parts are drawn. Unset, the view switcher and *Edit columns* are **off**, the command bar, search, paging, page size and record count on. Keys: `enableViewSwitcher`, `enableQuickFind`, `enableCommandBar`, `enableEditColumns`, `enablePagination`, `enablePageSizeSwitcher`, `enableRecordCount`. Bound controls have the same object, filled from their bindings.
- `data`: anything of yours, read back with `datasetControl.getView().data`.

`control.parameters` is the grid's setup, `IPcfDatasetGridParameters`. A bound control's bindings are turned into the same object, so a script changes both the same way:

| Parameter | Unset | Binding |
|---|---|---|
| `enableEditing` | `false` | `EnableEditing` |
| `enableAutoSave` | `true` | `EnableAutoSave` |
| `enableSorting`, `enableFiltering`, `enableZebra`, `enableNavigation` | `true` | same names |
| `enableOptionSetColors` | `false` | `EnableOptionSetColors` |
| `selectableRows` | `'multiple'` | `SelectableRows` |
| `rowHeight` | `42` | `RowHeight` |
| `grouping` | only groups the columns set | `{}` adds the user's menu. `enableUserGrouping`, `pinGroupedColumns`, `defaultExpandedLevel` |
| `aggregation` | only totals the columns set | `{}` adds the user's menu. `enableUserAggregation` |
| `cellRangeSelection` | off | `{}`; with the fill handle `{ "handle": { "mode": "fill" } }` |
| `clipboard` | off | `{}` |
| `colDefs` | — | `GridColumns` |
| `licenseKey` | the control's own | `LicenseKey` |
| `inlineRibbon` | off | bound only: `{ commandButtonIds, columnName? }` |

There is no `enableGrouping` and no `enableAggregation` here. An unknown key is ignored without a message.

## Columns: what goes where

A column has two descriptions, and a setting in the wrong one does nothing:

| | `Columns` / a view's `columns` | `GridColumns` / `colDefs` |
|---|---|---|
| Says | What the column **is** | How the grid **draws** it |
| Matched by | `name` | `colId` (the column's `name`) |
| Position | `order`, not the place in the array; a column without one comes after all that have it | Follows `columns` |
| New entries | Added as columns | Ignored: the column must exist |
| Holds | `displayName`, `dataType`, `isHidden`, `isPrimary`, `isVirtual`, `isPersistent`, `visualSizeFactor` (width), `order`, `disableSorting`, `grouping: { isGrouped }`, `aggregation: { aggregationFunction }`, `metadata` (`OptionSet`, `IsValidForUpdate`, `RequiredLevel`, `SupportedAggregations`, `CanBeGrouped`, `SupportedFilterConditionOperators`) | AG Grid's own (`pinned`, `headerName`, `autoHeight`, `suppressMovable`, …) and `context` |

`context` is the library's part of a column definition:

```json
[
  { "colId": "name", "pinned": "left" },
  { "colId": "amount", "context": { "alignment": "center" } },
  { "colId": "done", "context": { "oneClickEdit": true } },
  { "colId": "phone", "context": { "control": { "renderer": { "parameters": { "PrefixIcon": { "raw": { "iconName": "Phone" } } } } } } },
  { "colId": "color", "context": { "control": { "editor": { "name": "talxis_TALXIS.PCF.ColorPicker" } } } }
]
```

- `alignment`: `left`, `center`, `right`; numbers are right when unset.
- `oneClickEdit`: the cell takes input in place, with no double click. Needs editing. On many columns it slows the grid.
- `control.parameters` go to both the cell and its editor, `control.renderer` / `control.editor` to one. `name` is a PCF, `parameters` are `{ "<Name>": { "raw": value } }`.

**A virtual column** (`isVirtual: true`) is not in the data source; a script gives it values. It needs `dataType`, and `IsValidForUpdate: false` unless the user may edit it. Add `isPersistent: true` so it stays in the provider after the user removes it in *Edit columns*.

**A related column** is named `<link-entity alias>.<attribute>`. Find the alias in the view's `fetchxml` or `layoutxml`.

## Texts: `{{t 'key'}}` and `{{ field }}`

Two markers, resolved at different times:

| | `{{t 'key'}}` | `{{ field }}` |
|---|---|---|
| Replaced with | The `Translations` text in the user's language | What the data source already says at the same place |
| Example | `"name": "{{t 'views.open'}}"` | `"displayName": "{{ displayName }} (CZK)"` |
| Works in | View `name` and `group.name`, everything in `columns` and `EntityMetadata` | `columns` and `EntityMetadata` |
| Not in | `dataSource`, `data`, `control.parameters` (so not `GridColumns`/`colDefs`) | view names, and the same |

`Translations`:

```json
{
  "views.open":    { "1033": "Open deals", "1029": "Otevřené obchody" },
  "columns.total": { "1033": "Total of {{ name }}", "1029": "Celkem {{ name }}" }
}
```

- The text is taken by the user's language id (LCID), else `1033`, else the first one. An unknown key shows as the key, with one console warning.
- Values for a text: `{{t 'columns.total' name: 'sales'}}`. A variable the marker leaves out stays and is filled like `{{ field }}`.
- `{{ field }}` is [Liquid](https://liquidjs.com), so filters work: `{{ displayName | upcase }}`. An `OptionSet` entry is matched by its `Value`: `{ "OptionSet": [{ "Value": 1, "Label": "{{ Label }} ★" }] }`.
- A grid column's header comes from the column's `displayName`. Set it in `columns`, where markers work, not as `headerName` in `colDefs`.
- Markers a script puts into `config` are translated too, because translation runs after it. For text a script shows itself (alerts, command labels), pick by `Xrm.Utility.getGlobalContext().userSettings.languageId`.

These translate your own views and columns. The control's own words (*Filter by*, *Save*) come from its resx files (`localization.md`).

## The config script

```js
async function onDatasetControlInitialized({ datasetControl, controlId, config, setConfig }) {
    //hooks and listeners first
    datasetControl.controls.observe('grid', grid => { /* … */ });
    //then hand the setup over; the control loads once this is called
    setConfig(config);
}
```

The web resource is `ClientApiWebresourceName`, the global function `ClientApiFunctionName`. Both run on the host's page through `Xrm.Utility.executeFunction`, which also exists in the Portal.

| Parameter | |
|---|---|
| `datasetControl` | The control being loaded. New on every load |
| `controlId` | VirtualDataset: `<bound column>.fieldControl`, so one script tells its controls apart. For a bound control compare `config.view.id` (lower case, no braces) |
| `config` | The bindings on the first load, what you last passed to `setConfig` on later ones. Markers are still untranslated. Keep `view.control.parameters` when you change a view: the built-in AG Grid key of VirtualDataset is in there |
| `setConfig(config)` | **Must be called on every load, also when nothing changed.** The skeleton stays until then, and stays for good if the script forgets; a script that throws shows the load error |

`config` is `{ views, metadata }` for VirtualDataset and `{ view, metadata }` for a bound control, where `view` is `{ id, name, columns, grouping, control, parameters, data }`; `id` and `name` are the host's and cannot be changed. In the Portal the script runs once per view it opens, with the view's own config.

**The function runs on every load**: when the control first shows, when the user switches the view, saves *Edit columns*, or the control reloads. Add hooks to the `datasetControl` you were handed, never to one kept from before. What you change in `config` must give the same result when applied twice: `config` is your own last output, so append a column only when it is not there.

**What the control kept wins over the script.** After a view switch, *Edit columns* or a reload, the view's columns, sorting, filters, search, page and page size come back as the user left them, after your `config` and your `services.observe('provider', …)` callback. What a script sets there counts on the view's first load only, except a column's `metadata`, which is read from your `config` every time. In VirtualDataset give the view a new `id` to start afresh; a bound control's `id` is the host's.

### When things exist

| Reach | With | When |
|---|---|---|
| The ribbon, view switcher, column editor, search, paging | `datasetControl.ribbon`, `.viewSwitcher`, `.editColumns`, `.quickFind`, `.pagination`, `.pageSizeSwitcher` | At once. In Power Apps a bound control draws no ribbon, switcher or search, so hooks on them show nothing |
| The provider, before its first page | `datasetControl.services.observe('provider', provider => …)` | Runs when it is made |
| The provider, later | `datasetControl.provider` | In callbacks; throws before the control has loaded |
| The grid | `datasetControl.controls.observe('grid', grid => …)` | Each time a grid is drawn |
| The open view, the theme, messages | `datasetControl.getView()`, `.getTheme()`, `.notifications.add({ id, level, text })` | `getView()` once loaded. Two or more messages fold into one line that only says how many there are; `.notifications.remove(id)` the old one to keep the new one readable |

A function returned from an `observe` callback is its cleanup. `x.hooks.<thing>.add(hook)` returns its remover; on the `datasetControl` you were handed you do not need either, as it goes with everything on it.

After a hook's own data changes, redraw with `grid.cells.render()`, or for some of them `grid.cells.render({ recordIds, columnNames })`.

### Change the setup

```js
const addOnce = (columns, column) => columns.some(existing => existing.name === column.name) ? columns : [...columns, column];

setConfig({
    ...config,
    metadata: { ...config.metadata, DisplayCollectionName: "{{t 'collection.deals'}}" },
    view: {
        ...config.view,
        //last, as it has no order; see below to place it
        columns: addOnce(config.view.columns, { name: 'sum', displayName: 'Sum', dataType: 'Decimal', isVirtual: true, metadata: { IsValidForUpdate: false } }),
        control: { ...config.view.control, parameters: { ...config.view.control?.parameters, enableOptionSetColors: true } },
    },
});
```

To place a column, put the array in the order you want and number it: `columns.map((column, order) => ({ ...column, order }))`.

Data from an API: await it, then pass views whose `dataSource` is the records (`DataProvider` `Memory`). The skeleton shows meanwhile. Catch a failed request and call `setConfig` anyway.

```js
const deals = await (await fetch(url)).json();
setConfig({ metadata: { PrimaryIdAttribute: 'id' }, views: [{ id: 'deals', name: 'Deals', dataSource: deals, columns: DEAL_COLUMNS, control: config.views[0]?.control }] });
```

The `control` carries the built-in AG Grid key over. The control puts that key only on the views in the `Views` binding, so when a script makes all the views, bind a starter such as `[{ "id": "start" }]`.

### Query, records and saving

```js
datasetControl.services.observe('provider', provider => {
    provider.getPaging().setPageSize(25);
    provider.setFiltering({ filterOperator: 0, conditions: [{ attributeName: 'name', conditionOperator: 6, value: '%review' }] });
    provider.setSorting([{ name: 'name', sortDirection: 0 }]);
    provider.addEventListener('onRecordLoaded', record => {
        record.expressions.setValueExpression('sum', () => (record.getValue('price') ?? 0) + (record.getValue('tax') ?? 0));
        record.expressions.setFormattedValueExpression('name', text => text && `★ ${text}`);
        record.expressions.setRequiredLevelExpression('name', () => 'required');
    });
    provider.addEventListener('onAfterRecordSaved', result => console.log(result.recordId, result.success));
});
```

- Record expressions: value, formatted value, disabled, required level, currency symbol. Set them in `onRecordLoaded`; a reload clears them.
- A grouped list loads each opened group through a provider of its own, whose `onRecordLoaded` bubbles up, so one listener sees every record. `record.getSummarizationType() === 'none'` is a real record, not a group or total row.
- Events: `onNewDataLoaded`, `onRecordLoaded`, `onRecordColumnValueChanged(record, columnName, newValue)`, `onRecordsSelected(ids)`, `onBeforeRecordSaved(record)`, `onAfterRecordSaved(result)`, `onAfterSaved(results)`, `onAfterRecordsDeleted(results)`, `onError(message)`, `onDestroyed`.
- Filters: `filterOperator` is `0` for and, `1` for or. `conditionOperator`: `0` equal, `1` not equal, `2` greater, `3` less, `4` greater or equal, `5` less or equal, `6` like (`%` in the value), `12` empty, `13` not empty.
- Save somewhere else: `provider.setInterceptor('onRecordSave', async (record, defaultAction) => { …; return { recordId: record.getRecordId(), success: true, fields: ['name'] }; })`. In a grouped list the groups' providers do not inherit it, so set it in `onRecordLoaded` on `record.getDataProvider()`, once per provider.
- Set a date with a `Date`: `grid.fields.get(record, 'start').setValue(new Date(2026, 11, 24))`.
- Open a record another way with `grid.hooks.openRecord`, not an `onOpenDatasetItem` interceptor: in a Power Apps Grid that interceptor replaces the host's opening, so its default skips the host's Open command.
- What *Edit columns* offers: `provider.hooks.availableColumns.add((columns, options) => …)`, changing `columns` in place.
- With auto save on, `onAfterSaved` runs after every edited cell. Do not open a dialog from it.

### Rows and cells

All inside `datasetControl.controls.observe('grid', grid => { … })`. A hook changes its first argument in place. The second one names the cell: `{ record, columnName, row, value, formattedValue }`, where `row` is `'record'`, `'group'` or `'total'` and `value` is what that cell shows, also in group and total rows.

| To | Hook |
|---|---|
| Colour a cell | `grid.cells.hooks.theme.add((builder, cell) => builder.tint('#107c10', 'subtle'))`; `'solid'` fills it. Fonts: `builder.edit('key', theme => { theme.fonts.medium.fontWeight = 600; })`, with one key per kind of edit |
| Colour a whole row | `grid.rows.addRowClass('is-late', ({ record }) => …)` with `grid.theme.hooks.styles.add(({ styles }) => { styles.push({ '.is-late .ag-cell': { backgroundColor: '#fde7e9 !important' } }); })`. Every cell sets its own background, so name `.ag-cell` and use `!important`. After a value changes: `grid.rows.refreshRowClasses([record])` |
| Show a cell as loading | `grid.cells.hooks.loading.add((result, cell) => { result.isLoading ||= … })` |
| Put buttons in a cell | `grid.cells.hooks.commands.add((result, cell) => result.commands.push({ key, text, iconName, iconOnly, onExecute, commands }))`; shown while the row is hovered, focused or selected. `commands` nests a menu; `result.overflowCommands` go under the dots |
| Draw or edit a cell with a PCF | `grid.cells.hooks.control.add((result, cell) => { if (cell.takesInput) { result.control.name = 'talxis_TALXIS.PCF.ColorPicker'; } })`. `takesInput` is true for the editor |
| Pass a cell's control a parameter | `result.control.parameters.PrefixIcon = { raw: { iconName: 'Phone' } }` in the same hook |
| Report a wrong value | `grid.validation.hooks.result.add((result, { record, columnName }) => { result.error = true; result.errorMessage = '…'; })` |
| Lock cells, rows, columns | `grid.modules.find('editing')?.locks.hooks.cell.add((result, { record, columnName }) => { result.isLocked ||= … })`, also `.row`, `.column`; `undefined` with editing off |
| Set a row's height | `grid.rows.hooks.height.add((result, { record }) => { result.height = 80; })` |
| Open something else | `grid.hooks.openRecord.add(request => { request.isHandled = true; … })`; `request.reference` is the record, `request.columnName` the link. Open it the usual way later with `datasetControl.provider.openDatasetItem(request.reference)` |
| Change how columns are drawn | `grid.columns.hooks.definitions.add(columnDefs => …)`, in place |
| Add a column without data, such as for buttons | `columnDefs.push(grid.columns.createUnboundColDef({ colId: 'actions', initialWidth: 220 }))` in the same hook, then fill it with `cells.hooks.commands` |
| Refuse a selection | `grid.modules.observe('rowSelection', rowSelection => rowSelection.hooks.selectRecords.add((selection, { provider }) => { selection.recordIds = selection.recordIds.filter(id => …); }))`. Read the records from that `provider.getRecordsMap()`, which is the group's own in a grouped list |
| Change lines, corners, spacing | `grid.theme.hooks.agTheme.add(result => { result.theme = result.theme.withParams({ wrapperBorderRadius: 8 }); })`. `headerBackgroundColor` does nothing: header cells set their own background |
| Set AG Grid options | `grid.hooks.agGridOptions.add(result => { result.options.… })` |

A script cannot hand the grid a React component: the grid runs in an iframe with its own React. Use hooks and PCFs; a component needs a PCF built with the library (`pcf.md`, `onSetup`).

A PCF used in a cell gets the cell's value as `value` and under its own bound property, plus `Record`, `Provider`, `Column`, `CellType` (`'renderer'` or `'editor'`), `ColumnAlignment`, `AutoFocus`, `IsPrimaryColumn`, `EnableNavigation`, and what the hook or `colDefs` added. It must render in `updateView`, not `init`, and start `init` with `context.factory.fireEvent('onInit', this)`. In Power Apps `height: 100%` does not reach the cell's height: the PCF sits in wrappers only as tall as what it draws, at the top of the cell. To centre it, set `height: 100%` on those wrappers too, the parents of its container with the class `flexbox` (a Power Apps internal, so check it after updates).

### Ribbon and row buttons

```js
//the bar above the grid: VirtualDataset and the Portal
datasetControl.ribbon.hooks.commands.add(commands => {
    commands.unshift({ id: 'contoso.ping', label: 'Ping', tooltip: 'Ping', icon: { name: 'Heart' }, onExecute: () => ping() });
});
```

A ribbon command has `id`, `label`, `icon: { name }`, `disabled`, and `onExecute` or `commands`; a cell command has `key`, `text`, `iconName`. `datasetControl.ribbon.reload()` runs the hooks again. In Power Apps the bar above a Grid is the host's: change it in the table's ribbon.

`InlineRibbonButtonIds` draws the host's ribbon buttons in each row, in a column of its own (`colId` `inlineRibbon`, 160 wide, pinned right):

- Home page ids look like `Mscrm.HomepageGrid.<table>.Edit`, subgrid ids `Mscrm.SubGrid.<table>.Edit`. Delete on a home page is `Mscrm.HomepageGrid.<table>.DeleteMenu`. A view shown in both lists both kinds; unknown ids are skipped.
- The buttons load when a row is hovered, focused or selected, so the column is empty at first. The ribbon's own visibility rules apply to that row.
- Widen it with `GridColumns`: `[{ "colId": "inlineRibbon", "headerName": "", "width": 360 }]`.
- Change them in `grid.cells.hooks.commands` for `columnName === 'inlineRibbon'`: `result.commands.splice(0, result.commands.length, ...changed)`.
- On a group's row they act on the records selected under it.

### View switcher and Edit columns

```js
//under the views in the view switcher
datasetControl.viewSwitcher.hooks.commands.add(commands => {
    commands.push({ key: 'help', text: 'About these views', iconName: 'Help', onExecute: () => openHelp() });
});
//above the column list; nothing changes in the grid until the user saves
datasetControl.editColumns.hooks.commands.add((commands, session) => {
    commands.push({ key: 'less', text: 'Only the names', iconName: 'Filter', onExecute: () => {
        session.getColumns().filter(({ name }) => name !== 'name').forEach(({ name }) => session.removeColumn(name));
    } });
});
//on every chosen column
datasetControl.editColumns.hooks.columnCommands.add((commands, column, session) => {
    const [first] = session.getColumns();
    if (first.name !== column.name) {
        commands.unshift({ key: 'first', text: 'Move to the front', iconName: 'DoubleChevronUp', iconOnly: true, onExecute: () => session.moveColumn(column.name, first.name) });
    }
});
```

### Data that arrives later

Load once per page, show the cells as loading, redraw when it is there:

```js
function additionalInfo(datasetControl, load) {
    const values = new Map();
    let pending = [];
    const loadPending = async () => {
        const records = pending;
        pending = [];
        const results = await load(records.map(record => record.getRecordId()));
        records.forEach((record, index) => values.set(record.getRecordId(), results[index]));
        datasetControl.controls.find('grid')?.cells.render({ columnNames: ['info'] });
    };
    datasetControl.services.observe('provider', provider => provider.addEventListener('onRecordLoaded', record => {
        if (record.getSummarizationType() !== 'none') {
            return;
        }
        record.expressions.setValueExpression('info', () => values.get(record.getRecordId()) ?? null);
        //a page hands over its records one after another
        if (pending.push(record) === 1) {
            setTimeout(loadPending);
        }
    }));
    datasetControl.controls.observe('grid', grid => grid.cells.hooks.loading.add((result, { record, columnName, row }) => {
        result.isLoading ||= columnName === 'info' && row === 'record' && !values.has(record.getRecordId());
    }));
}
```

`info` is a virtual column of the view.

## When it does not behave

- **The skeleton never goes away**: the script did not call `setConfig`, threw first, or `ClientApiWebresourceName` is empty.
- **A setting does nothing**: it is in the wrong description (see "Columns: what goes where"), or misspelt in `control.parameters`, where an unknown key is ignored.
- **`{{t '…'}}` shows as written**: it is in `colDefs`, `GridColumns`, `data` or `dataSource`.
- **No row buttons**: `InlineRibbonButtonIds` is empty or has the other location's ids, the ribbon hides the button for that record, or the row is not hovered. After an upgrade, see "Grid: bindings" in `migration/dataset-pcf.md`.
- **An empty column with `---` in every row where the row buttons were**: `_talxis_gridRibbonButtons` is still in `Columns` (`migration/dataset-pcf.md`, "Grid: bindings").
- **A host command says nothing is selected or acts on too few rows**: `CommandRecords` is not bound, or its view has filters. In Power Apps commands take at most 1,000 selected records.
- **An *AG Grid* watermark**: `LicenseKey` or a view's `licenseKey` holds an expired key; empty it to use the control's own. In VirtualDataset also when a script made the views without keeping `control.parameters` (see "Change the setup").
- **The grid says *Save the record to see this data.***: the form's record is new. A list says it too while a record is open in a dialog over it; open the record in a side pane instead (`Xrm.App.sidePanes`).
- **The grid is about one row high**: `Height` is `100%` in a section that is not expanded to the full tab. Empty it, or set pixels.
- **An added column is last**: it has no `order`.
- **Sorting, filters or columns a script sets do nothing after a reload**: the control put back what it kept (see "The config script").
- **A date a script set shows as long text and is not saved**: an older build of the control, which takes only dates of the grid's own window. Update it, or take the constructor from a date the record holds: `const GridDate = record.getValue('start').constructor; grid.fields.get(record, 'start').setValue(new GridDate(date.getTime()))`.
- **`datasetControl.provider` throws**: the script read it before the load; use `services.observe('provider', …)`.
- **Changes to a view's settings do not show**: not published, only one form factor changed, or the browser has the old view cached; reload twice.
