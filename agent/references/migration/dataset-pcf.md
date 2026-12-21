# Upgrading the grid PCFs: Grid, VirtualDataset, the Portal's View

Moves forms, views and scripts set up for the old grid PCFs (built on `@talxis/base-controls` 1.x) to the new ones. It covers configuration and web resource scripts. How the new controls work is in [`../dataset-pcf.md`](../dataset-pcf.md); read it first. For a PCF of your own that imports the library, use [`dataset.md`](dataset.md).

The new controls do not read the old setup. An old script that takes `{ dataset }` never calls `setConfig`, so its control stays on the skeleton.

## Which version is there

| Sign | Old | New |
|---|---|---|
| `customcontrols` version of `talxis_TALXIS.PCF.Grid` and `…VirtualDataset` (a build server may number them differently, so trust the next signs) | `0.0.x` | `0.1.x` |
| Grid's data-sets in `formxml` / `layoutxml` | `Grid`, `RibbonGroupingDataset` | `Dataset`, `CommandRecords` |
| VirtualDataset's data | `Data` and `Columns` | `Views` |
| The script's argument | `{ controlId, dataset }` | `{ datasetControl, controlId, config, setConfig }` |
| A script's calls | `setInterceptor('columns', …)`, `record.expressions.ui.…` | `setConfig(…)`, `….hooks.….add(…)` |

## Workflow

1. **List what is used.** In the solution, find every `customControl` named `talxis_TALXIS.PCF.Grid` or `talxis_TALXIS.PCF.VirtualDataset` in `formxml`, in `savedquery.layoutxml` and in `customcontroldefaultconfigs`, and every script named in `ClientApiWebresourceName`. Include the JSON stored in columns that `Data`, `Columns` or `EntityMetadata` are bound to.
2. **Save the originals** of all of it, outside the environment.
3. **Install the new controls** in a test environment first. The bindings, the JSON and the scripts have to change together with them.
4. **Write down the defaults that changed** (below), so nothing changes behaviour by accident.
5. **Move the bindings** per control, in all three form factors (0, 1, 2).
6. **Rewrite the script**, one feature at a time, with the tables and recipes below.
7. **Publish**, then load each page twice: the first load may still use the old settings.
8. **Go through the checklist** at the end, next to the old environment.

## Defaults that changed

Set these explicitly wherever the old behaviour must stay:

| Setting | Old | New | To keep the old |
|---|---|---|---|
| Auto save | off | **on** | `EnableAutoSave` `false`; in a view `"enableAutoSave": false` |
| Row selection | `single` | **`multiple`** | `SelectableRows` `single`; in a view `"selectableRows": "single"` |
| VirtualDataset's grouping and totals menus | `EnableGrouping`, `EnableAggregation` | off until the object is there | `"grouping": {}`, `"aggregation": {}` |

Auto save is the one to look at: a user who edits a cell and expects *Save* now saves at once, and a script on `onAfterSaved` runs after every cell.

## Grid: bindings

| Old | New |
|---|---|
| data-set `Grid` | data-set `Dataset` |
| data-set `RibbonGroupingDataset` | data-set `CommandRecords`, with the same view: no filters, and the linked tables the main view shows |
| `Columns` | `Columns`, without the keys listed in [Columns](#columns) |
| the column `_talxis_gridRibbonButtons` in `Columns` | Remove it. `InlineRibbonButtonIds` alone draws the buttons, in a column of their own. Left in, it is an empty text column, `---` in every row |
| that column's `visualSizeFactor` | `GridColumns`: `[{ "colId": "inlineRibbon", "headerName": "", "width": 300 }]` |
| no `InlineRibbonButtonIds`, with row buttons from the ribbon (the Portal) | `InlineRibbonButtonIds`: the `commandButtonId`s of the buttons that showed in the rows. Without one id there is no `inlineRibbon` column |
| every other property | Same name, same values |

On the Portal, an old setup often had no `InlineRibbonButtonIds`: the row buttons were the ribbon buttons the Portal marks inline. A button is marked when its command has an enable rule, with an `Id` that does not start with `Mscrm`, holding a `SelectionCountRule` with `Minimum="1"` and `Maximum="1"`. The new grid ignores the mark, and the Portal's bar leaves out all but a few native ones, so until they are listed they show nowhere.

```xml
<!-- old -->
<data-set name="Grid"><ViewId>{…}</ViewId>…</data-set>
<data-set name="RibbonGroupingDataset"><ViewId>{…}</ViewId>…</data-set>
<Columns type="Multiple" static="true">[{"name":"_talxis_gridRibbonButtons","dataType":"SingleLine.Text","visualSizeFactor":300},{"name":"amount","alignment":"center"}]</Columns>
<EnableEditing type="Enum" static="true">true</EnableEditing>
<!-- new -->
<data-set name="Dataset"><ViewId>{…}</ViewId>…</data-set>
<data-set name="CommandRecords"><ViewId>{…}</ViewId>…</data-set>
<GridColumns type="Multiple" static="true">[{"colId":"inlineRibbon","headerName":"","width":300},{"colId":"amount","context":{"alignment":"center"}}]</GridColumns>
<EnableEditing type="Enum" static="true">true</EnableEditing>
<EnableAutoSave type="Enum" static="true">false</EnableAutoSave>
```

New and optional: `GridColumns`, `EntityMetadata`, `Translations`, `EnableEditColumns`, `EnableCellRangeSelection`, `EnableClipboard`, `EnableFillHandle`, `LicenseKey`.

## VirtualDataset: bindings

Only `bindingField`, `DataProvider`, `EntityMetadata`, `Height` and the two `ClientApi…` properties stay. Everything else moves into a view of the new `Views` binding. A control that had one `Data` gets one view.

| Old binding | In the view |
|---|---|
| `Data` | `dataSource`: the FetchXML as a string; for `Memory` the records as an array, not as a string |
| `Columns` | `columns`, without the keys listed in [Columns](#columns) |
| `EnableEditing`, `EnableAutoSave`, `EnableSorting`, `EnableFiltering`, `EnableNavigation`, `EnableOptionSetColors`, `EnableZebra`, `SelectableRows`, `RowHeight` | `control.parameters`: the same name in camelCase, with JSON values (`true`, `42`) |
| `EnableGrouping`, `EnableGroupedColumnsPinning`, `DefaultExpandedGroupLevel` | `control.parameters.grouping`: `{ "pinGroupedColumns": …, "defaultExpandedLevel": … }` |
| `EnableAggregation` | `control.parameters.aggregation`: `{}` |
| `GroupingType` | `grouping.type` |
| `EnableQuickFind`, `EnableCommandBar`, `EnableEditColumns`, `EnablePagination`, `EnablePageSizeSwitcher`, `EnableRecordCount` | `parameters`: the same name in camelCase |
| `InlineRibbonButtonIds` | Nothing: add the buttons in the script ([Commands](#commands)) |
| `EntityMetadata.SavedQueries` (columns for *Edit columns* over `Memory`) | List those columns in `columns` with `"isHidden": true` |

There is no `enableGrouping` or `enableAggregation` in `control.parameters`; they are ignored silently.

```json
// old: DataProvider = FetchXml, Data = <fetch …>, EnableEditing = true, EnableGrouping = true, EnableAggregation = true
// Columns:
[{ "name": "name", "displayName": "Custom name" },
 { "name": "amount", "alignment": "center", "oneClickEdit": true },
 { "name": "phone", "controls": [{ "appliesTo": "renderer", "bindings": { "PrefixIcon": { "value": { "iconName": "Phone" }, "type": "SingleLine.Text" } } }] }]

// new: DataProvider = FetchXml, Views:
[{
  "id": "default",
  "name": "All records",
  "dataSource": "<fetch …>",
  "columns": [{ "name": "name", "displayName": "Custom name" }, { "name": "amount" }, { "name": "phone" }],
  "control": { "name": "grid", "parameters": {
    "enableEditing": true, "enableAutoSave": false, "selectableRows": "single", "grouping": {}, "aggregation": {},
    "colDefs": [
      { "colId": "amount", "context": { "alignment": "center", "oneClickEdit": true } },
      { "colId": "phone", "context": { "control": { "renderer": { "parameters": { "PrefixIcon": { "raw": { "iconName": "Phone" } } } } } } }
    ] } }
}]
```

The JSON may stay in the column the old `Data` was bound to; make sure the column is long enough for it.

## The Portal's View: bindings

The Portal carries the control itself, so this starts when the Portal is upgraded. Home page settings are read from the view's custom control in `layoutxml`, subgrid settings from the form, as before. The Grid's table above applies, and:

| Old | New |
|---|---|
| data-sets `Grid`, `RibbonGroupingDataset` | `Dataset`, `CommandRecords` |
| `DisableNewGrid`, which switched to the older grid | Removed: there is one grid. Its settings move as in the next rows |
| `EnableGroupBy` | `EnableGrouping` |
| `GroupByAttributes` | `Columns`: `"grouping": { "isGrouped": true }` on each |
| `AggregateObjectArray` | `Columns`: `"aggregation": { "aggregationFunction": "sum" }` on each |
| `AggregationButtonPlacement` | Removed: grouping and totals are in the column menu |
| `HomePageGridClientApiRibbonButtonId` | Removed: set `ClientApiWebresourceName` and `ClientApiFunctionName` in the view's custom control |
| `DisplayCommandBar`, `EnableViewPicker`, `EnableQuickFind`, `EnableUserQueries`, `ViewId`, `ViewIds`, `RecordsPerPage`, `RelationshipName` | Same |

A script runs once for each view the user opens. One script can serve Power Apps and the Portal: `Xrm.Utility.executeFunction` exists in both, and `datasetControl.ribbon` hooks show only where the control or the Portal draws the bar.

## Columns

Keys a column no longer has. They are ignored, so move them to `GridColumns` (bound) or `control.parameters.colDefs` (virtual), matched by `colId`:

| Old, on the column | New, on the column definition |
|---|---|
| `alignment` | `context.alignment` |
| `oneClickEdit` | `context.oneClickEdit` |
| `autoHeight` | `autoHeight` |
| `isDraggable: false` | `suppressMovable: true` |
| `controls: [{ appliesTo, name, bindings }]` | `context.control`: `renderer`, `editor`, or for `both` the same in each. `name` stays |
| `bindings: { X: { value, type } }` | `parameters: { X: { raw: value } }`. Icons are objects, not JSON strings |
| `type: 'action'` (a column for buttons) | A script adds it: `grid.columns.createUnboundColDef` ([Commands](#commands)) |

Still on the column: `name`, `displayName`, `dataType`, `isHidden`, `isPrimary`, `isVirtual`, `visualSizeFactor`, `order`, `disableSorting`, `grouping`, `aggregation`, `metadata`. A column that is not in Dataverse must say `"isVirtual": true`. `alias` is not needed.

## Scripts

### The entry function

```js
// old
function onDatasetControlInitialized({ controlId, dataset }) {
    dataset.setMetadata({ DisplayCollectionName: 'Deals' });
    dataset.paging.setPageSize(25);
    dataset.addEventListener('onRecordLoaded', record => { … });
}
// new
function onDatasetControlInitialized({ datasetControl, controlId, config, setConfig }) {
    datasetControl.services.observe('provider', provider => {
        provider.getPaging().setPageSize(25);
        provider.addEventListener('onRecordLoaded', record => { … });
    });
    setConfig({ ...config, metadata: { ...config.metadata, DisplayCollectionName: 'Deals' } });
}
```

- It runs on every load, not once. State kept in a variable inside the function starts empty each time; keep what must survive outside it.
- `controlId` of a bound Grid was the view's id. Now read `config.view.id`; a VirtualDataset keeps `<column>.fieldControl`.
- Columns and metadata set on the provider are lost on the next load. Put them in `config`.

### `dataset` members

| Old | New |
|---|---|
| `dataset` | `provider`, from `datasetControl.services.observe('provider', …)`; in callbacks `datasetControl.provider` |
| `dataset.getDataProvider()` | the same `provider` |
| `dataset.paging`, `.setPageSize(n)` | `provider.getPaging()`, `.setPageSize(n)` |
| `dataset.filtering.setFilter(f)`, `.clearFilter()` | `provider.setFiltering(f)`, `provider.setFiltering(null)` |
| `dataset.sorting` | `provider.getSorting()`, `provider.setSorting([…])` |
| `dataset.records`, `dataset.sortedRecordIds` | `provider.getRecordsMap()`, `provider.getSortedRecordIds()` |
| `dataset.columns` | `provider.getColumns()` |
| `dataset.setColumns(…)`, `dataset.setMetadata(…)` | `config` ([Columns and metadata](#columns-and-metadata)) |
| `dataset.setDataSource(…)` | `dataSource` of a view in `config` |
| `dataset.getDataSource()` | `provider.getDataSource()` |
| `dataset.render()` | `datasetControl.controls.find('grid')?.cells.render()`; not needed after `record.setValue` |
| `dataset.refresh()` | `provider.refresh()` |
| event `onDatasetItemOpened` | `grid.hooks.openRecord` |
| event `onDatasetDestroyed` | `onDestroyed` on the provider, or the function an `observe` callback returns |
| events `onRecordLoaded`, `onNewDataLoaded`, `onRecordsSelected`, `onRecordColumnValueChanged`, `onBeforeRecordSaved`, `onAfterRecordSaved` | Same, on the provider |

### Interceptors

| Old | New |
|---|---|
| `columns` | `config` ([Columns and metadata](#columns-and-metadata)) |
| `onFirstDataLoad` | Await before `setConfig` ([Data from an API](#data-from-an-api)) |
| `onOpenDatasetItem` | `grid.hooks.openRecord` ([Opening a record](#opening-a-record)) |
| `onRecordSave` | Same, on the provider. Return a promise of `{ recordId, success, fields, errors? }` |
| `onRetrieveRecordCommand` | `datasetControl.ribbon.hooks.commands` for the bar, `grid.cells.hooks.commands` for rows ([Commands](#commands)) |

### Record expressions

`record.expressions.setX` still works, in `onRecordLoaded`. Everything under `record.expressions.ui` is ignored: those became hooks of the grid.

| Old | New |
|---|---|
| `setValueExpression`, `setFormattedValueExpression`, `setDisabledExpression` | Same |
| `setValidationExpression` | `grid.validation.hooks.result` |
| `ui.setControlParametersExpression` | `grid.cells.hooks.control`, changing `result.control.parameters` |
| `ui.setCustomControlsExpression` | `grid.cells.hooks.control`, setting `result.control.name`. `appliesTo: 'editor'` is `cell.takesInput`, `'renderer'` is `!cell.takesInput`, `'both'` needs no condition |
| `ui.setCustomFormattingExpression` | `grid.cells.hooks.theme` |
| `ui.setLoadingExpression` | `grid.cells.hooks.loading` |
| `ui.setNotificationsExpression` | `grid.cells.hooks.commands` |
| `ui.setHeightExpression` | `grid.rows.hooks.height`, for the row, not for a column |

A hook is added once for the grid, not once per record: read the record and column from its second argument. Code that looked up `column.grouping.alias` or `column.aggregation.alias` to read a group's or total's value goes away; `value` is what the cell shows, and `row` says which kind it is.

## Script recipes

Each "new" snippet goes before `setConfig`, inside `datasetControl.controls.observe('grid', grid => { … })` where it uses `grid`.

### Columns and metadata

```js
// old
dataset.setInterceptor('columns', columns => {
    const map = new Map(columns.map(column => [column.name, column]));
    map.set('height', { ...map.get('height'), displayName: 'Height [cm]' });
    map.set('sum', { ...map.get('sum'), name: 'sum', displayName: 'Sum', dataType: 'Decimal' });
    return [...map.values()];
});
// new: `view` is config.view on a bound control, each of config.views on a virtual one
const withColumns = view => {
    const map = new Map((view.columns ?? []).map(column => [column.name, column]));
    map.set('height', { ...map.get('height'), name: 'height', displayName: 'Height [cm]' });
    map.set('sum', { ...map.get('sum'), name: 'sum', displayName: 'Sum', dataType: 'Decimal', isVirtual: true, metadata: { IsValidForUpdate: false } });
    return { ...view, columns: [...map.values()] };
};
setConfig(config.view ? { ...config, view: withColumns(config.view) } : { ...config, views: config.views.map(withColumns) });
```

On a VirtualDataset, `view.columns` holds only what the binding lists, not what the saved view or FetchXML adds; a column named here is laid over the loaded one. To build on the loaded text use a template: `displayName: '{{ displayName }} [cm]'`. When the change is fixed, it needs no script: put it in the binding.

### Data from an API

```js
// old
dataset.setInterceptor('onFirstDataLoad', async () => {
    dataset.setMetadata({ PrimaryIdAttribute: 'id' });
    dataset.setColumns(COLUMNS);
    dataset.setDataSource(await loadPosts());
});
// new, in an async entry function
let posts = [];
try {
    posts = await loadPosts();
}
catch (error) {
    console.error(error);
}
setConfig({ metadata: { PrimaryIdAttribute: 'id' }, views: [{ id: 'posts', name: 'Posts', dataSource: posts, columns: COLUMNS }] });
```

### Opening a record

```js
// old
dataset.setInterceptor('onOpenDatasetItem', (reference, defaultAction) => { log(reference); return defaultAction(reference); });
// new: leave isHandled alone and the record opens as usual
grid.hooks.openRecord.add(request => log(request.reference));
// new: replace it, or open the record later
grid.hooks.openRecord.add(request => {
    request.isHandled = true;
    confirmAndOpen(request.reference, () => datasetControl.provider.openDatasetItem(request.reference));
});
```

### Validation

```js
// old, per record
record.expressions.setValidationExpression('sum', () => ({ error: record.getValue('sum') <= 0, errorMessage: 'Has to be positive' }));
// new
grid.validation.hooks.result.add((result, { record, columnName }) => {
    if (columnName === 'sum' && record.getValue('sum') <= 0) {
        result.error = true;
        result.errorMessage = 'Has to be positive';
    }
});
```

### Conditional formatting

```js
// old
record.expressions.ui.setCustomFormattingExpression('bmi', theme => ({
    backgroundColor: record.getValue('bmi') > 30 ? theme.semanticColors.errorBackground : theme.semanticColors.successBackground,
    themeOverride: { fonts: { medium: { fontWeight: 600 } } },
}));
// new: text and link colours follow the tint
grid.cells.hooks.theme.add((builder, { columnName, value }) => {
    if (columnName === 'bmi' && typeof value === 'number') {
        builder.tint(value > 30 ? '#d13438' : '#107c10', 'subtle');
        builder.edit('bold', theme => { theme.fonts.medium.fontWeight = 600; });
    }
});
```

Use `'solid'` for a colour that is already the background you want, such as one stored in the record.

### Control parameters and custom controls

```js
// old
record.expressions.ui.setControlParametersExpression('phone', parameters => ({ ...parameters, PrefixIcon: { raw: JSON.stringify({ iconName: 'Phone' }) } }));
record.expressions.ui.setCustomControlsExpression('color', () => [{ appliesTo: 'editor', name: 'talxis_TALXIS.PCF.ColorPicker' }]);
// new
grid.cells.hooks.control.add((result, { columnName, takesInput }) => {
    if (columnName === 'phone') {
        result.control.parameters.PrefixIcon = { raw: { iconName: 'Phone' } };
    }
    if (columnName === 'color' && takesInput) {
        result.control.name = 'talxis_TALXIS.PCF.ColorPicker';
    }
});
```

### Loading

```js
// old
record.expressions.ui.setLoadingExpression('info', () => !cache.has(record.getRecordId()));
// new
grid.cells.hooks.loading.add((result, { record, columnName, row }) => {
    result.isLoading ||= columnName === 'info' && row === 'record' && !cache.has(record.getRecordId());
});
```

Old scripts loaded extra data on `onNewDataLoaded` from `dataset.sortedRecordIds`, which missed the records of opened groups. Use "Data that arrives later" in [`../dataset-pcf.md`](../dataset-pcf.md).

### Commands

Notifications, the `_talxis_gridRibbonButtons` column of a VirtualDataset and `onRetrieveRecordCommand` all become commands.

| Old | New |
|---|---|
| notification `uniqueId`, `text`, `iconName`, `buttonProps.iconOnly` | `key`, `text`, `iconName`, `iconOnly` |
| `actions: [{ actions: [fn] }]` | `onExecute: fn` |
| several `actions: [{ message, actions: [fn] }]` | `commands: [{ key, text, onExecute }]` |
| `messages` above the choices | Removed |
| ribbon command `commandButtonId`, `label`, `tooltip`, `icon: 'Heart'`, `execute`, `children` | `id`, `label`, `tooltip`, `icon: { name: 'Heart' }`, `onExecute`, `commands` |
| `canExecute: false`, `shouldBeVisible: false` | `disabled: true`, leave the command out |
| `options.isInline` | The bar and the rows have separate hooks |

```js
// old
record.expressions.ui.setNotificationsExpression('actions', () => [{ uniqueId: 'run', iconName: 'LightningBolt', text: 'Run', actions: [{ actions: [() => run(record)] }] }]);
// new: a column for buttons, and its buttons
grid.columns.hooks.definitions.add(columnDefs => {
    columnDefs.push(grid.columns.createUnboundColDef({ colId: 'actions', initialWidth: 200, context: { alignment: 'right' } }));
});
grid.cells.hooks.commands.add((result, { record, columnName, row }) => {
    if (columnName === 'actions' && row === 'record') {
        result.commands.push({ key: 'run', text: 'Run', iconName: 'LightningBolt', onExecute: () => run(record) });
    }
});
```

```js
// old
dataset.setInterceptor('onRetrieveRecordCommand', async (options, defaultAction) => [...(options.isInline ? [] : [topButton]), ...await defaultAction(options)]);
// new, outside the grid callback
datasetControl.ribbon.hooks.commands.add(commands => {
    commands.unshift({ id: 'contoso.ping', label: 'Ping', icon: { name: 'Heart' }, onExecute: () => ping() });
});
```

Buttons used to show on every row. Now they show on the row that is hovered, focused or selected.

### A custom ribbon PCF in the row

An old setup named a PCF such as `CustomRibbonDemo` on `_talxis_gridRibbonButtons` and drew `GridInlineRibbon` in it. Most of these need no PCF now:

- Other texts or icons: change `result.commands` in `grid.cells.hooks.commands` where `columnName === 'inlineRibbon'`.
- Another look: `grid.cells.hooks.theme` for that column, for example `builder.tint(datasetControl.getTheme().palette.themePrimary, 'solid')`.
- UI that no hook can draw: a bound PCF of your own ([`../pcf.md`](../pcf.md)), with the cell's `commands.onRenderCommandBar` slot.

## PCFs used in cells

A PCF an old setup used as a cell control keeps its name and is assigned as above. What it receives changed:

| Old parameter | New |
|---|---|
| `Dataset` | `Provider`, the data provider: the `dataset` members table applies to it |
| `PrefixIcon`, `SuffixIcon` as JSON strings | Objects |
| `ShouldUnmountWhenOutputChanges` | Not passed |
| `value`, `Record`, `Column`, `EnableNavigation`, `ColumnAlignment`, `IsPrimaryColumn`, `ShowErrorMessage`, `CellType`, `AutoFocus`, `IsInlineNewEnabled`, `EnableTypeSuffix`, `EnableOptionSetColors` | Same |
| — | Also passed: `Cell`, `Runtime` (the grid), `IsMultiline`, `FillAvailableSpace`, `IsCellCustomizer` |

Unchanged: it renders in `updateView`, starts `init` with `context.factory.fireEvent('onInit', this)`, loads nothing by itself when used as a renderer, and wraps its pop-ups in `context.fluentDesignLanguage.applicationTheme`. `context.mode.isControlDisabled` now says whether the cell is locked, for a renderer too; use `CellType` to tell the two apart.

## The old documentation, section by section

For someone who arrives with a page of the old docs (`docs.talxis.com`, Virtual Dataset):

| Old section | Now |
|---|---|
| Data Providers, FetchXml and Memory | `DataProvider` stays; the data is a view's `dataSource` |
| Lookup, file and image columns in Memory data | Same record values. The table's key is `_x_value@Microsoft.Dynamics.CRM.lookuplogicalname`; the old page wrote it without `value` |
| Column Configuration, Extended Properties | [Columns](#columns) |
| Related columns, virtual columns | Same names; `isVirtual: true` |
| Entity Metadata | `EntityMetadata` stays; `SavedQueries` in it does not |
| Height, Full Tab | `Height` stays |
| Saving | Auto save is now on by default |
| Grouping and Aggregations | `grouping` and `aggregation` on the column stay; the menus are `grouping: {}`, `aggregation: {}` |
| Ribbon, Inline Ribbon | [Commands](#commands); `InlineRibbonButtonIds` on bound controls |
| Grid, `RibbonGroupingDataset` | `CommandRecords` |
| Client Extensibility | [Scripts](#scripts) |
| Interceptors | [Interceptors](#interceptors) |
| Record Expressions, Custom Controls | [Record expressions](#record-expressions) |
| Cell Customizers, alignment, bindings, custom PCF | [Columns](#columns), [PCFs used in cells](#pcfs-used-in-cells) |
| Cell Customizers, asynchronous code | "Data that arrives later" in [`../dataset-pcf.md`](../dataset-pcf.md) |

## Checklist

Compare each page with the old one:

- The grid loads; the skeleton goes away on the first load, after switching the view and after saving *Edit columns*.
- The same columns, names, widths, alignment and colours. Virtual columns have their values, also after moving to another page and opening a group.
- Editing starts where it did. A changed cell is saved when it used to be: at once, or on *Save*.
- Selecting one or several rows, as before. Host commands act on all selected rows, also inside groups.
- Grouping and totals are offered in the column menu where they were.
- Row buttons show on hover and do their job; buttons of the bar are there.
- Links and double clicks open the record, or do what the script says.
- No *AG Grid* watermark: an old `licenseKey` that was copied over may have expired. Leave it out.
- The console shows no errors and no missing translation keys.
