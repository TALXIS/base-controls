# Upgrade the ready-made Grid, VirtualDataset and Portal View

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers moving the bindings, the JSON and the scripts of the shipped dataset PCFs from the old controls to the new ones.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

Read this when a form, a view or a web resource was set up for the old `talxis_TALXIS.PCF.Grid` or `talxis_TALXIS.PCF.VirtualDataset`, built on `@talxis/base-controls` 1.x. How the new ones are set up: `talxis-frontend-packaged-pcf.md`; what their script can do: `talxis-frontend-packaged-pcf-script.md`. For a PCF of your own that imports the library, read `talxis-frontend-upgrade-dataset.md` instead.

The new controls do not read the old setup. An old script takes `{ dataset }` and never calls `setConfig`, so its control stays on the skeleton for good.

## One control, before and after

A bound Grid with one script. The old binding and script:

```xml
<data-set name="Grid"><ViewId>{…}</ViewId></data-set>
<data-set name="RibbonGroupingDataset"><ViewId>{…}</ViewId></data-set>
<Columns type="Multiple" static="true">[{"name":"_talxis_gridRibbonButtons","dataType":"SingleLine.Text","visualSizeFactor":300},{"name":"amount","alignment":"center"}]</Columns>
<EnableEditing type="Enum" static="true">true</EnableEditing>
<ClientApiWebresourceName type="SingleLine.Text" static="true">contoso_orders.js</ClientApiWebresourceName>
<ClientApiFunctionName type="SingleLine.Text" static="true">Orders.onGridInitialized</ClientApiFunctionName>
```

```js 1.x
Orders.onGridInitialized = ({ controlId, dataset }) => {
    dataset.setMetadata({ DisplayCollectionName: 'Orders' })
    dataset.paging.setPageSize(25)
    dataset.addEventListener('onRecordLoaded', record => {
        record.expressions.setDisabledExpression('amount', () => record.getValue('statuscode') !== '1')
        record.expressions.ui.setCustomFormattingExpression('amount', theme =>
            record.getValue('amount') > 50000 ? { backgroundColor: theme.semanticColors.errorBackground } : undefined)
    })
}
```

The new ones:

```xml
<data-set name="Dataset"><ViewId>{…}</ViewId></data-set>
<data-set name="CommandRecords"><ViewId>{…}</ViewId></data-set>
<GridColumns type="Multiple" static="true">[{"colId":"inlineRibbon","headerName":"","width":300},{"colId":"amount","context":{"alignment":"center"}}]</GridColumns>
<EnableEditing type="Enum" static="true">true</EnableEditing>
<EnableAutoSave type="Enum" static="true">false</EnableAutoSave>
<SelectableRows type="Enum" static="true">single</SelectableRows>
<InlineRibbonButtonIds type="SingleLine.Text" static="true">contoso.order.Approve,contoso.order.Reject</InlineRibbonButtonIds>
<ClientApiWebresourceName type="SingleLine.Text" static="true">contoso_orders.js</ClientApiWebresourceName>
<ClientApiFunctionName type="SingleLine.Text" static="true">Orders.onGridInitialized</ClientApiFunctionName>
```

```js
const Orders = {}

Orders.onGridInitialized = ({ datasetControl, config, setConfig }) => {
    datasetControl.services.observe('provider', provider => {
        provider.getPaging().setPageSize(25)
        provider.addEventListener('onRecordLoaded', record => {
            record.expressions.setDisabledExpression('amount', () => record.getValue('statuscode') !== '1')
        })
    })
    datasetControl.controls.observe('grid', grid => {
        grid.cells.hooks.theme.add((builder, { columnName, value, row }) => {
            if (row === 'record' && columnName === 'amount' && value > 50000) {
                builder.tint(grid.fluentTheme.palette.red, 'subtle')
            }
        })
    })
    setConfig({ ...config, metadata: { ...config.metadata, DisplayCollectionName: 'Orders' } })
}

window.Orders = Orders
```

## Which version is installed

| Sign | Old | New |
|---|---|---|
| Version of `talxis_TALXIS.PCF.Grid` and `…VirtualDataset` in `customcontrols`. A build server may number them differently, so trust the next rows | `0.0.x` | `0.1.x` |
| The Grid's data-sets in `formxml` or `layoutxml` | `Grid`, `RibbonGroupingDataset` | `Dataset`, `CommandRecords` |
| The VirtualDataset's data | `Data` and `Columns` | `Views` |
| What the script gets | `{ controlId, dataset }` | `{ datasetControl, controlId, config, setConfig }` |

## Do it in this order

1. **List what is used.** Find every `customControl` with one of the two names in `formxml`, in `savedquery.layoutxml` and in `customcontroldefaultconfigs`, and every script named in `ClientApiWebresourceName`. Include the JSON stored in columns that `Data`, `Columns` or `EntityMetadata` are bound to.
2. **Save the originals** outside the environment.
3. **Install the new controls in a test environment.** Bindings, JSON and scripts have to change together with them.
4. **Move the bindings** in all three form factors (0, 1, 2), with the defaults below.
5. **Rewrite the script** one feature at a time.
6. **Publish, then load each page twice**: the first load may still use the old settings.
7. **Compare** with the old environment, with the list at the end.

## Defaults that changed

Set these wherever the old behaviour must stay:

| Setting | Old | New | To keep the old |
|---|---|---|---|
| Auto save | off | **on** | `EnableAutoSave` `false`; in a view `"enableAutoSave": false` |
| Row selection | `single` | **`multiple`** | `SelectableRows` `single`; in a view `"selectableRows": "single"` |
| The VirtualDataset's search box | off | **on** | `"enableQuickFind": false` in the view's `parameters` |
| Row buttons | on every row | on the row that is hovered, focused or selected | |
| A script that throws or is not found | logged; the grid loaded without it | the control shows the error | Catch what may fail inside the script |

Auto save matters most: a user who edits a cell now saves at once, and a script on `onAfterRecordSaved` runs after every cell.

## Grid: bindings

| Old | New |
|---|---|
| data-set `Grid` | data-set `Dataset` |
| data-set `RibbonGroupingDataset` | data-set `CommandRecords` with the same view: no filters, and the linked tables the main view shows |
| `Columns` | `Columns`, without the keys listed under "Columns" |
| The column `_talxis_gridRibbonButtons` in `Columns` | Remove it: left in, it is a text column with `---` in every row. `InlineRibbonButtonIds` alone draws the buttons, in a column of their own |
| That column's `visualSizeFactor` | `GridColumns`: `[{ "colId": "inlineRibbon", "headerName": "", "width": 300 }]` |
| No `InlineRibbonButtonIds`, with row buttons from the ribbon (the Portal) | `InlineRibbonButtonIds`: the `commandButtonId`s of those buttons, separated by commas. Without an id there is no such column |
| Every other property | The same name and values |

On the Portal the row buttons used to be the ribbon buttons it marks as inline: those whose command has an enable rule, with an `Id` that does not start with `Mscrm`, holding a `SelectionCountRule` with `Minimum="1"` and `Maximum="1"`. The new grid ignores the mark, and the bar leaves those buttons out, so they show nowhere until you list them.

New properties: `GridColumns`, `EntityMetadata`, `Translations`, `EnableEditColumns`, `EnableCellRangeSelection`, `EnableClipboard`, `EnableFillHandle`, `LicenseKey`.

## VirtualDataset: bindings

`bindingField`, `DataProvider`, `EntityMetadata`, `Height` and the two `ClientApi…` properties stay. Everything else moves into one view of the new `Views` binding.

| Old binding | In the view |
|---|---|
| `Data` | `dataSource`: the FetchXML as a string; for `Memory` the records as an array, not as a string |
| `Columns` | `columns`, without the keys listed under "Columns" |
| `EnableEditing`, `EnableAutoSave`, `EnableSorting`, `EnableFiltering`, `EnableNavigation`, `EnableOptionSetColors`, `EnableZebra`, `SelectableRows`, `RowHeight` | `control.parameters`: the same name in camelCase, with JSON values (`true`, `42`) |
| `EnableGrouping`, `EnableGroupedColumnsPinning`, `DefaultExpandedGroupLevel` | `control.parameters.grouping`: `{ "pinGroupedColumns": …, "defaultExpandedLevel": … }`; `{}` is enough to turn it on |
| `EnableAggregation` | `control.parameters.aggregation`: `{}` |
| `GroupingType` | `grouping.type` |
| `EnableQuickFind`, `EnableCommandBar`, `EnableEditColumns`, `EnablePagination`, `EnablePageSizeSwitcher`, `EnableRecordCount` | `parameters`: the same name in camelCase |
| `InlineRibbonButtonIds` | None: add the buttons in the script |
| `EntityMetadata.SavedQueries` (columns for *Edit columns* over `Memory`) | Those columns in `columns`, with `"isHidden": true` |

`enableGrouping` and `enableAggregation` in `control.parameters` do nothing and give no error.

The old `Columns` of a `FetchXml` control with editing, grouping and totals:

```json
[{ "name": "name", "displayName": "Custom name" },
 { "name": "amount", "alignment": "center", "oneClickEdit": true },
 { "name": "phone", "controls": [{ "appliesTo": "renderer", "bindings": { "PrefixIcon": { "value": { "iconName": "Phone" }, "type": "SingleLine.Text" } } }] }]
```

The new `Views`:

```json
[{
  "id": "default",
  "name": "All records",
  "dataSource": "<fetch …>",
  "columns": [{ "name": "name", "displayName": "Custom name" }, { "name": "amount" }, { "name": "phone" }],
  "parameters": { "enableQuickFind": false },
  "control": { "name": "grid", "parameters": {
    "enableEditing": true, "enableAutoSave": false, "selectableRows": "single", "grouping": {}, "aggregation": {},
    "colDefs": [
      { "colId": "amount", "context": { "alignment": "center", "oneClickEdit": true } },
      { "colId": "phone", "context": { "control": { "renderer": { "parameters": { "PrefixIcon": { "raw": { "iconName": "Phone" } } } } } } }
    ] } }
}]
```

The JSON may stay in the column `Data` was bound to; check that the column is long enough.

## Portal View: bindings

The Portal carries the control itself, so this starts when the Portal is upgraded. A home page reads its settings from the view's custom control in `layoutxml`, a subgrid from the form, as before. The Grid's table applies, and:

| Old | New |
|---|---|
| `DisableNewGrid`, which chose an even older grid | Gone; there is one grid. The settings of that one move as below |
| `EnableGroupBy` | `EnableGrouping` |
| `GroupByAttributes` | `Columns`: `"grouping": { "isGrouped": true }` on each |
| `AggregateObjectArray` | `Columns`: `"aggregation": { "aggregationFunction": "sum" }` on each |
| `AggregationButtonPlacement` | Gone: grouping and totals are in the column menu |
| `HomePageGridClientApiRibbonButtonId` | Gone: set `ClientApiWebresourceName` and `ClientApiFunctionName` in the view's custom control |
| `DisplayCommandBar`, `EnableViewPicker`, `EnableQuickFind`, `EnableUserQueries`, `ViewId`, `ViewIds`, `RecordsPerPage`, `RelationshipName` | The same |

The script runs once for each view the user opens. One script can serve Power Apps and the Portal.

## Columns

These keys on a column are ignored now. Move them to `GridColumns` (bound) or `control.parameters.colDefs` (virtual), where `colId` is the column's name:

| Old, on the column | New, on the column definition |
|---|---|
| `alignment`, `oneClickEdit` | `context.alignment`, `context.oneClickEdit` |
| `autoHeight` | `autoHeight` |
| `isDraggable: false` | `suppressMovable: true` |
| `controls: [{ appliesTo, name, bindings }]` | `context.control`: `renderer`, `editor`, or the same in each for `both`. `name` stays |
| `bindings: { X: { value, type } }` | `parameters: { X: { raw: value } }`. Icons are objects, not JSON strings |
| `type: 'action'`, a column for buttons | The script adds it, see "Commands" |

Still on the column: `name`, `displayName`, `dataType`, `isHidden`, `isPrimary`, `isVirtual`, `visualSizeFactor`, `order`, `disableSorting`, `grouping`, `aggregation`, `metadata`. A column that is not in Dataverse must say `"isVirtual": true`. `alias` is not needed.

## The script

- It runs on every load of the control (a view switch, *Edit columns*), not once. Keep what must survive outside the function.
- Call `setConfig` in every case, also after an error: the control waits for it.
- `config` is `{ view, metadata }` on a bound control and `{ views, metadata }` on a VirtualDataset. Columns and metadata set on the provider are lost on the next load, so put them there.
- From the second load on, `config` is what you set last. A change must give the same result when it is applied twice: add a column only when it is not there.
- `controlId` of a bound Grid was the view's id; read `config.view.id`. On a VirtualDataset it stays `<column>.fieldControl`.

| Old | New |
|---|---|
| `dataset`, `dataset.getDataProvider()` | `provider` from `datasetControl.services.observe('provider', …)`; inside callbacks `datasetControl.provider` |
| `dataset.paging.setPageSize(n)` | `provider.getPaging().setPageSize(n)` |
| `dataset.filtering.setFilter(f)`, `.clearFilter()` | `provider.setFiltering(f)`, `provider.setFiltering(null)` |
| `dataset.sorting` | `provider.getSorting()`, `provider.setSorting([…])` |
| `dataset.records`, `dataset.sortedRecordIds` | `provider.getRecordsMap()`, `provider.getSortedRecordIds()` |
| `dataset.columns` | `provider.getColumns()` |
| `dataset.setColumns(…)`, `dataset.setMetadata(…)`, interceptor `columns` | `config` |
| `dataset.setDataSource(…)` | `dataSource` of a view in `config` |
| `dataset.refresh()`, `dataset.getDataSource()` | The same on `provider` |
| `dataset.render()` | `datasetControl.controls.find('grid')?.cells.render()`; not needed after `record.setValue` |
| Interceptor `onFirstDataLoad` | Load before you call `setConfig` |
| Interceptor `onOpenDatasetItem`, event `onDatasetItemOpened` | `grid.hooks.openRecord` |
| Interceptor `onRecordSave` | The same on `provider`; return a promise of `{ recordId, success, fields, errors? }` |
| Interceptor `onRetrieveRecordCommand` | `datasetControl.ribbon.hooks.commands` for the bar, `grid.cells.hooks.commands` for the rows |
| Event `onDatasetDestroyed` | `onDestroyed` on `provider`, or the function an `observe` callback returns |
| Events `onRecordLoaded`, `onNewDataLoaded`, `onRecordsSelected`, `onRecordColumnValueChanged`, `onBeforeRecordSaved`, `onAfterRecordSaved` | The same on `provider` |

`record.expressions.setValueExpression`, `setFormattedValueExpression`, `setDisabledExpression` and `setValidationExpression` still work in `onRecordLoaded`. **Everything under `record.expressions.ui` is ignored without an error.** The sections below show its successors. A hook is added once for the grid, not once per record; it runs for group and total rows too, and `row` says which kind it is.

A date from `record.getValue()` is a `Date` now, not text: drop `split`, `slice` and `===` on it. Numbers, choices (`'1'`, text) and lookups are as they were.

The snippets that use `grid` go into `datasetControl.controls.observe('grid', grid => { … })`, before `setConfig`.

### Columns and metadata

```js 1.x
dataset.setInterceptor('columns', columns => {
    const map = new Map(columns.map(column => [column.name, column]))
    map.set('height', { ...map.get('height'), displayName: 'Height [cm]' })
    map.set('sum', { name: 'sum', displayName: 'Sum', dataType: 'Decimal' })
    return [...map.values()]
})
```

```js
//view is config.view on a bound control, and each of config.views on a virtual one
const withColumns = view => {
    const map = new Map((view.columns ?? []).map(column => [column.name, column]))
    map.set('height', { ...map.get('height'), name: 'height', displayName: '{{ displayName }} [cm]' })
    map.set('sum', { name: 'sum', displayName: 'Sum', dataType: 'Decimal', isVirtual: true, metadata: { IsValidForUpdate: false } })
    return { ...view, columns: [...map.values()] }
}
setConfig(config.view ? { ...config, view: withColumns(config.view) } : { ...config, views: config.views.map(withColumns) })
```

On a VirtualDataset `view.columns` holds only what the binding lists. A column you name is laid over the loaded one, and `{{ displayName }}` is the loaded name. A change that never varies needs no script: put it in the binding.

### Data from an API

```js 1.x
dataset.setInterceptor('onFirstDataLoad', async () => {
    dataset.setMetadata({ PrimaryIdAttribute: 'id' })
    dataset.setColumns(COLUMNS)
    dataset.setDataSource(await loadPosts())
})
```

```js
Posts.onInitialized = async ({ setConfig }) => {
    let posts = []
    try {
        posts = await loadPosts()
    }
    catch (error) {
        console.error(error)
    }
    setConfig({ metadata: { PrimaryIdAttribute: 'id' }, views: [{ id: 'posts', name: 'Posts', dataSource: posts, columns: COLUMNS }] })
}
```

### Opening a record

```js 1.x
dataset.setInterceptor('onOpenDatasetItem', (reference, defaultAction) => isOwnTable(reference) ? openPanel(reference) : defaultAction(reference))
```

```js
grid.hooks.openRecord.add(request => {
    if (isOwnTable(request.reference)) {
        //without this the record opens as usual
        request.isHandled = true
        openPanel(request.reference)
    }
})
```

To open the record as usual later, after a question: `datasetControl.provider.openDatasetItem(request.reference)`.

### Controls in cells

```js 1.x
record.expressions.ui.setControlParametersExpression('phone', parameters => ({ ...parameters, PrefixIcon: { raw: JSON.stringify({ iconName: 'Phone' }) } }))
record.expressions.ui.setCustomControlsExpression('color', () => [{ appliesTo: 'editor', name: 'talxis_TALXIS.PCF.ColorPicker' }])
record.expressions.ui.setLoadingExpression('info', () => !cache.has(record.getRecordId()))
```

```js
grid.cells.hooks.control.add((result, { columnName, takesInput }) => {
    if (columnName === 'phone') {
        result.control.parameters.PrefixIcon = { raw: { iconName: 'Phone' } }
    }
    //takesInput is appliesTo: 'editor', !takesInput is 'renderer'
    if (columnName === 'color' && takesInput) {
        result.control.name = 'talxis_TALXIS.PCF.ColorPicker'
    }
})
grid.cells.hooks.loading.add((result, { record, columnName, row }) => {
    result.isLoading ||= columnName === 'info' && row === 'record' && !cache.has(record.getRecordId())
})
```

- `setCustomFormattingExpression` is `grid.cells.hooks.theme`, as in the first example. `builder.tint(colour, 'subtle')` makes a light background with readable text; `'solid'` uses the colour itself, such as one stored in the record.
- `setHeightExpression` is `grid.rows.hooks.height`, for the row and not for a column.
- Old scripts loaded extra data on `onNewDataLoaded` for `dataset.sortedRecordIds`, which misses the records in opened groups. Load it for the records of `onRecordLoaded`, then call `grid.cells.render()`.

### Commands

Notifications, the `_talxis_gridRibbonButtons` column and `onRetrieveRecordCommand` all become commands.

```js 1.x
record.expressions.ui.setNotificationsExpression('actions', () => [{ uniqueId: 'run', iconName: 'LightningBolt', text: 'Run', actions: [{ actions: [() => run(record)] }] }])
dataset.setInterceptor('onRetrieveRecordCommand', async (options, defaultAction) => [...(options.isInline ? [] : [pingButton]), ...await defaultAction(options)])
```

```js
grid.columns.hooks.definitions.add(columnDefs => {
    columnDefs.push(grid.columns.createUnboundColDef({ colId: 'actions', initialWidth: 200, context: { alignment: 'right' } }))
})
grid.cells.hooks.commands.add((result, { record, columnName, row }) => {
    if (columnName === 'actions' && row === 'record') {
        result.commands.push({ key: 'run', text: 'Run', iconName: 'LightningBolt', onExecute: () => run(record) })
    }
})
//on the control, outside the grid's callback
datasetControl.ribbon.hooks.commands.add(commands => {
    commands.unshift({ id: 'contoso.ping', label: 'Ping', icon: { name: 'Heart' }, onExecute: () => ping() })
})
```

| Old | New |
|---|---|
| Notification `uniqueId`, `buttonProps.iconOnly` | `key`, `iconOnly`; `text` and `iconName` stay |
| `actions: [{ actions: [fn] }]` | `onExecute: fn` |
| Several `actions: [{ message, actions: [fn] }]` | `commands: [{ key, text, onExecute }]`. The `messages` above the choices are gone |
| Ribbon command `commandButtonId`, `icon: 'Heart'`, `execute`, `children` | `id`, `icon: { name: 'Heart' }`, `onExecute`, `commands`; `label` and `tooltip` stay |
| `canExecute: false` | `disabled: true` |
| `shouldBeVisible: false` | Leave the command out |

A PCF that was named on `_talxis_gridRibbonButtons` only to draw the row buttons its own way is mostly not needed: change `result.commands` for `columnName === 'inlineRibbon'`, and its look in `grid.cells.hooks.theme`.

## PCFs used in cells

A PCF used as a cell control keeps its name. What it receives changed:

| Old parameter | New |
|---|---|
| `Dataset` | `Provider`; the table under "The script" applies to it |
| `PrefixIcon`, `SuffixIcon` as JSON strings | Objects |
| `ShouldUnmountWhenOutputChanges` | Not passed |
| `value`, `Record`, `Column`, `EnableNavigation`, `ColumnAlignment`, `IsPrimaryColumn`, `ShowErrorMessage`, `CellType`, `AutoFocus`, `IsInlineNewEnabled`, `EnableTypeSuffix`, `EnableOptionSetColors` | The same |
| | Also: `Cell`, `Runtime` (the grid), `IsMultiline`, `FillAvailableSpace`, `IsCellCustomizer` |

`context.mode.isControlDisabled` now says whether the cell is locked, for a renderer too; tell renderer and editor apart by `CellType`.

## Compare with the old page

- The grid loads; the skeleton goes away on the first load, after a view switch and after saving *Edit columns*.
- The same columns, names, widths, alignment and colours. Virtual columns have values on the next page and in an opened group too.
- A changed cell is saved when it used to be: at once, or on *Save*.
- One or several rows can be selected, as before, and the host's commands act on them.
- Grouping and totals are in the column menu where they were.
- Row buttons show on hover and work; the buttons of the bar are there.
- Links and double clicks open the record, or do what the script says.
- No *AG Grid* watermark. An old `licenseKey` that was copied over may have expired: leave it out.
