# A PCF over a view's records

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers a PCF of your own that shows the records of a Dataverse view or subgrid, or of views you define, and what of loading, saving, grouping and totals is done where.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

Read this to write a PCF with a grid over records. Read `talxis-frontend-pcf.md` first for the project, the packages and the build. If bindings and a script are enough to get what you need, take the ready-made controls instead and compile nothing: `talxis-frontend-packaged-pcf.md`.

| | Bound: `PcfBoundDatasetEntry` | Virtual: `PcfVirtualDatasetEntry` |
|---|---|---|
| Records | The host's view or subgrid | Views from the `Views` property: FetchXML, or records as JSON |
| Placed on | A table's view or a subgrid | A text column of a form |
| View switcher, search, command bar | The host draws them | The control draws them |

## A grid over the host's view

Shipments: weight drawn as a bar, late ones tinted, delivered ones locked, a button in the row. Create the project as in `talxis-frontend-pcf.md`, with `--name ShipmentGrid --template dataset`.

`ShipmentGrid/ControlManifest.Input.xml`:

```xml
<?xml version="1.0" encoding="utf-8" ?>
<manifest>
  <control namespace="Contoso" constructor="ShipmentGrid" version="1.0.0" display-name-key="ShipmentGrid" description-key="ShipmentGrid_Desc" control-type="standard">
    <data-set name="Dataset" display-name-key="Dataset" cds-data-set-options="displayCommandBar:true;displayViewSelector:true;displayQuickFind:true" />
    <data-set name="CommandRecords" display-name-key="CommandRecords" />
    <property name="Height" display-name-key="Height" of-type="SingleLine.Text" usage="input" required="false" />
    <property name="Columns" display-name-key="Columns" of-type="Multiple" usage="input" required="false" />
    <property name="EnableEditing" display-name-key="EnableEditing" of-type="Enum" usage="input" required="false">
      <value name="true" display-name-key="Yes" default="true">true</value>
      <value name="false" display-name-key="No">false</value>
    </property>
    <resources>
      <code path="index.ts" order="1" />
      <resx path="strings/ShipmentGrid.1033.resx" version="1.0.0" />
    </resources>
    <feature-usage>
      <uses-feature name="Utility" required="true" />
      <uses-feature name="WebAPI" required="true" />
    </feature-usage>
  </control>
</manifest>
```

`ShipmentGrid/index.ts`:

```ts
import { getPcfBoundDatasetGridParameters, PcfBoundDatasetEntry } from '@talxis/frontend'
import type { IInputs } from './generated/ManifestTypes'
import { ShipmentFrame } from './ShipmentFrame'

export class ShipmentGrid extends PcfBoundDatasetEntry<IInputs> {
    constructor() {
        super({
            frame: { component: ShipmentFrame },
            onConfigureControl: context => ({
                parameters: { ...getPcfBoundDatasetGridParameters(context.parameters), enableOptionSetColors: true },
            }),
        })
    }
}
```

`ShipmentGrid/ShipmentFrame.tsx`:

```tsx
import * as React from 'react'
import { createPcfBoundDatasetFrame, PcfBoundDatasetGrid, PcfBoundDatasetLayout } from '@talxis/frontend'
import { setupShipments } from './setupShipments'

export const ShipmentFrame = createPcfBoundDatasetFrame('shipments', props => <PcfBoundDatasetLayout {...props}>
    <PcfBoundDatasetGrid {...props} />
</PcfBoundDatasetLayout>, { onSetup: setupShipments })
```

`ShipmentGrid/setupShipments.ts`, the changes to the grid:

```ts
import * as React from 'react'
import type { IDatasetControl, IGrid, IGridCellRendererComponents } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'
import { WeightCell } from './WeightCell'

const STATUS = { open: '1', delivered: '2' }

//inside the cell, so the lock, the row buttons and the editor stay
const weightComponents: IGridCellRendererComponents = { columnControl: { onRender: () => React.createElement(WeightCell) } }

const isDelivered = (record: IRecord) => record.getValue('contoso_status') === STATUS.delivered

const isLate = (record: IRecord) => {
    const deliverBy = record.getValue('contoso_deliverby')
    return !isDelivered(record) && deliverBy instanceof Date && deliverBy.getTime() < new Date().setHours(0, 0, 0, 0)
}

const setupGrid = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        const weight = columnDefs.find(columnDef => columnDef.colId === 'contoso_weight')
        if (weight) {
            weight.cellRendererParams = { ...weight.cellRendererParams, components: weightComponents }
        }
    })
    grid.modules.observe('editing', editing => {
        editing.locks.hooks.row.add((result, { record }) => {
            result.isLocked ||= isDelivered(record)
        })
    })
    grid.cells.hooks.theme.add((builder, { record, row }) => {
        if (row === 'record' && isLate(record)) {
            builder.tint(grid.fluentTheme.palette.red)
        }
    })
    grid.cells.hooks.commands.add((result, { record, columnName, row }) => {
        if (row !== 'record' || columnName !== 'contoso_name' || isDelivered(record)) {
            return
        }
        result.commands.push({
            key: 'deliver',
            text: 'Delivered',
            iconName: 'CheckMark',
            onExecute: async () => {
                record.setValue('contoso_status', STATUS.delivered)
                await record.save()
            },
        })
    })
}

export const setupShipments = (datasetControl: IDatasetControl) => {
    datasetControl.controls.observe('grid', setupGrid)
}
```

`ShipmentGrid/WeightCell.tsx`:

```tsx
import * as React from 'react'
import { mergeStyleSets } from '@fluentui/react'
import { Field, useGridField } from '@talxis/frontend'

const MAX_WEIGHT = 1000

export const WeightCell = () => {
    const field = useGridField()
    const styles = React.useMemo(() => mergeStyleSets({ root: { alignSelf: 'center', padding: '0 9px' } }), [])
    return <div className={styles.root}>
        <Field.Progress percent={Number(field?.getValue() ?? 0) / MAX_WEIGHT * 100} text={field?.getFormattedValue() ?? ''} />
    </div>
}
```

- **Name the data-set `Dataset`.** The entry reads it by that name, and `extends PcfBoundDatasetEntry<IInputs>` does not compile without it.
- **`onSetup` belongs to the frame**, and so do your components: a React component from `index.ts` runs on the page's copy of React and fails with *Invalid hook call*.
- `setupShipments` runs for every load of the control, before there is a provider or a view.
- To draw in place, pass `onRender` and `onSetup` to the entry instead of `frame`. The page's global CSS then reaches the grid.
- Everything else you can change in `setupGrid`: `talxis-frontend-grid-customize.md`.

## What the host, the server and the control each do

The control reads the open view's FetchXML from the host and loads the records itself, with its own Web API calls. The host's own rows are not used.

| | Where | Good to know |
|---|---|---|
| Loading, paging | Server, one page at a time | The page size starts as the host's |
| Search, view switch | Host | A new query from the host loads the grid again |
| Sorting, filtering in the column menu | Server, over the whole view | Also set on the host's view, so its commands work on the same query |
| Grouping | Server: one query for each level, then the records of each group the user opens | At most 5,000 records in a group. Selecting is refused over 50 groups that were not opened. Dates, multi-select, file and virtual columns cannot be grouped |
| Totals | Server: one query over **all** records of the view, not only the page | Read again after each save, delete and load. Money is added up in the base currency. Over 50,000 records Dataverse refuses, and the grid shows its message in place of the total |
| Saving | Control: `updateRecord` with the changed columns only | See the next section |
| Selection | Control, passed on to the host | The host's commands act on it, on 1,000 records at most; a warning says so above that |
| Opening a record | Host | |

Groups and totals work on saved values. An edit that is not saved yet does not change them.

**`CommandRecords`** is a second data-set on the same table, bound to a view **without filters**. Through it the host's commands reach records that are not on the host's own page: in a grouped grid, after moving to page 2, for host buttons in the rows. Leave it out when you need none of that.

## How an edit is saved

- **Auto save is on by default** in a PCF grid. A changed cell, a paste, a fill and `grid.fields.get(record, name).setValue(value)` save the record at once.
- **`record.setValue(name, value)` never saves.** Call `await record.save()` after it, as the button above does. It returns `{ recordId, success, fields, errors }` and does not throw.
- **Before the server is asked**, the record's own rules run: required columns, lengths, ranges, and your `grid.validation.hooks.result`. A broken rule on *any* column of the record stops the save.
- **A refused save** keeps the new value in the cell, unsaved. A red icon appears at the start of the row; a click on it opens *Your changes were not saved* with the column and the message, which is your rule's text or the server's. It stays until the user presses *Dismiss* or a save succeeds.
- **While something is unsaved**, sorting, filtering, paging, a view switch in the host and `provider.refresh()` ask *This action will discard all unsaved changes. Would you like to continue?*
- **Turning auto save off** (`enableAutoSave: false`) needs a Save button of your own: in Power Apps the bar above a bound control is the host's and has none. Call `datasetControl.provider.save()` from it; `provider.clearChanges()` discards.
- **A grouped column is locked**, whatever your rules say. Code can still set it; the record moves to its new group after `await datasetControl.provider.refresh()`.
- **A date-only column** saves the day as it is, with no time zone shift. In a cell opened by double click the calendar takes the keyboard, so the user picks a day, or clicks into the text before typing. With `oneClickEdit` typing works at once. Text that is no date in the user's format is marked *Invalid date format.* and not saved.
- **Inactive records are not locked by themselves.** Lock them by `statecode`, and have it loaded: add it to `Columns` with `"isHidden": true` when the view does not show it.

## Set up the grid

`onConfigureControl` returns the `control` of the view. `getPcfBoundDatasetGridParameters` turns the maker's bindings into its parameters; what you write after the spread wins over them.

```ts
import { getPcfBoundDatasetGridParameters, type IPcfBoundDatasetGridInputs } from '@talxis/frontend'

const getControl = (inputs: IPcfBoundDatasetGridInputs) => ({
    parameters: {
        ...getPcfBoundDatasetGridParameters(inputs),
        enableEditing: true,
        selectableRows: 'single' as const,
        grouping: { defaultExpandedLevel: 0 },
        aggregation: {},
        colDefs: [{ colId: 'contoso_name', pinned: 'left' as const }],
    },
})
```

- Each parameter, its default and its property: `talxis-frontend-packaged-pcf.md`, "Set up the grid". Declare a property in your manifest under that name and type and the maker can set it. Properties you do not declare keep the default. Power Apps fills in a manifest's `default` value, the TALXIS Portal does not: there an unset property has the library's default.
- `Columns` renames, groups, totals and adds columns, as JSON (`talxis-frontend-packaged-pcf.md`, "Change the columns"). A column of the table that the view does not have is loaded too.
- A total from code, in `setupGrid`: `grid.modules.find('aggregation')?.addAggregation('contoso_weight', 'sum')`.
- An AG Grid licence key goes into `licenseKey`. Without one, this grid draws a watermark (`talxis-frontend-grid.md`, "Licence"): see "Do without an AG Grid licence".
- A script a maker adds runs after your setup, when the manifest has `ClientApiWebresourceName` and `ClientApiFunctionName` (both `SingleLine.Text`): `talxis-frontend-packaged-pcf-script.md`.
- `onConfigureControl` may be `async`. It runs once for each view.

`npm run build` does not notice a misspelt property name: it is never read. Compare names with the table.

## Do without an AG Grid licence

`Grid.ClientSide` draws the same records without a key; only grouping, cell ranges and the clipboard need one. Put it in place of `PcfBoundDatasetGrid` and choose the modules yourself:

```tsx
import * as React from 'react'
import { createAggregationModule, createEditingModule, createFilteringModule, createRowSelectionModule, createSortingModule, Grid, useDatasetControl } from '@talxis/frontend'
import type { IGrid } from '@talxis/frontend'

export const ShipmentsGrid = (props: { onSetup: (grid: IGrid) => void }) => {
    //what onConfigureControl returned
    const isEditable = !!useDatasetControl().getView()?.control?.parameters?.enableEditing
    return <Grid.ClientSide
        stateKey='grid'
        onSetup={props.onSetup}
        modules={[
            createRowSelectionModule({ mode: 'multiple' }), createSortingModule(), createFilteringModule(), createAggregationModule(),
            ...(isEditable ? [createEditingModule({ enableAutoSave: true })] : []),
        ]} />
}
```

## Draw something else than the grid

The layout takes anything that reads the dataset control, such as a map, or a component of your own:

```tsx
import * as React from 'react'
import { createPcfBoundDatasetFrame, PcfBoundDatasetLayout, useDataProviderEvents } from '@talxis/frontend'

const Names = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded', 'onRecordColumnValueChanged', 'onAfterRecordSaved'])
    return <ul>{provider.getRecords().map(record => <li key={record.getRecordId()}>{record.getFormattedValue('contoso_name')}</li>)}</ul>
}

export const NamesFrame = createPcfBoundDatasetFrame('names', props => <PcfBoundDatasetLayout {...props}><Names /></PcfBoundDatasetLayout>)
```

`PcfBoundDatasetLayout` draws messages, the footer and, when it is turned on, *Edit columns*, around its children. For things to tick off: `talxis-frontend-checklist.md`, "A checklist over a subgrid, in a PCF".

### Load what the view does not have

- **Columns.** The maker adds them to the view, or the control asks for them itself, before `super.init(…)` and `super.updateView(…)`: `Object.assign(context.parameters, { Columns: { raw: JSON.stringify([{ name: 'contoso_note', isHidden: true }]) } })`.
- **All records on one page.** In `onSetup`: `control.services.observe('provider', provider => provider.addEventListener('onBeforeFirstDataLoaded', () => provider.getPaging().setPageSize(5000)))`. Dataverse returns no more than that at once.

## Views of your own

`PcfVirtualDatasetEntry` shows the views in the `Views` property, with its own switcher, search, bar and footer. The manifest needs one bound property for the host; the entry does not read it:

```xml
<property name="bindingField" display-name-key="BindingField" of-type="SingleLine.Text" usage="bound" required="true" />
<property name="DataProvider" display-name-key="DataProvider" of-type="Enum" usage="input" required="true">
  <value name="Memory" display-name-key="Memory">Memory</value>
  <value name="FetchXml" display-name-key="FetchXml" default="true">FetchXml</value>
</property>
<property name="Views" display-name-key="Views" of-type="Multiple" usage="input" required="false" />
<property name="EntityMetadata" display-name-key="EntityMetadata" of-type="Multiple" usage="input" required="false" />
<property name="Height" display-name-key="Height" of-type="SingleLine.Text" usage="input" required="false" />
```

`VisitsFrame.tsx`:

```tsx
import * as React from 'react'
import { createPcfVirtualDatasetFrame, PcfDatasetGrid, PcfVirtualDatasetLayout } from '@talxis/frontend'

export const VisitsFrame = createPcfVirtualDatasetFrame('visits', props => <PcfVirtualDatasetLayout {...props}><PcfDatasetGrid /></PcfVirtualDatasetLayout>)
```

`index.ts`:

```ts
import { PcfVirtualDatasetEntry, type IPcfDatasetView } from '@talxis/frontend'
import type { IInputs } from './generated/ManifestTypes'
import { VisitsFrame } from './VisitsFrame'

const VISITS: IPcfDatasetView = {
    id: 'planned',
    name: 'Planned visits',
    dataSource: '<fetch count="50"><entity name="contoso_visit"><attribute name="contoso_name" /><attribute name="contoso_date" /></entity></fetch>',
    columns: [{ name: 'contoso_name' }, { name: 'contoso_date', displayName: 'Day' }],
    control: { name: 'grid', parameters: { enableEditing: true } },
    parameters: { enableViewSwitcher: true },
}

export class Visits extends PcfVirtualDatasetEntry<IInputs> {
    constructor() {
        super({
            frame: { component: VisitsFrame },
            //the maker's views, or these when the property is empty
            onConfigureViews: views => views.length > 0 ? views : [VISITS],
        })
    }
}
```

- The JSON of a view, key by key: `talxis-frontend-packaged-pcf.md`, "Write its views".
- `onConfigureViews` may be `async`, to load the records of `Memory`. It runs once, on the first load.
- `Memory` also needs `EntityMetadata`, at least `{ "PrimaryIdAttribute": "…" }`.
- With auto save off this control's bar has *Save* and *Discard changes*.
- Both entries show *Save the record to see this data.* on the form of a new record. `isUnavailable: () => false` turns that off.
- For a header of your own, draw `DatasetControl.Header`, `DatasetControl.Body` and the rest in the frame function instead of the layout. `props.parameters` say what the open view turns on.

## Try it without Dataverse

**A virtual control** runs in `npm start` with a mock that hands it records in memory:

```ts
import { createPcfVirtualDatasetMock, type IPcfDatasetScriptParameters, type IPcfVirtualDatasetConfig } from '@talxis/frontend'

export const visitsMock = createPcfVirtualDatasetMock({
    onLoadConfig: ({ setConfig }: IPcfDatasetScriptParameters<IPcfVirtualDatasetConfig>) => setConfig({
        metadata: { LogicalName: 'contoso_visit', PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'contoso_name' },
        views: [{
            id: 'planned',
            name: 'Planned visits',
            dataSource: [{ id: 'v1', contoso_name: 'Contoso, Prague', contoso_date: '2026-05-04' }, { id: 'v2', contoso_name: 'Fabrikam, Brno', contoso_date: '2026-05-06' }],
            columns: [
                { name: 'contoso_name', displayName: 'Name', dataType: 'SingleLine.Text' },
                { name: 'contoso_date', displayName: 'Day', dataType: 'DateAndTime.DateOnly', metadata: { Behavior: 2 } },
            ],
            control: { name: 'grid', parameters: { enableEditing: true } },
        }],
    }),
})
```

Pass it to the entry as `mock: visitsMock`. It does nothing on a page that has `Xrm`.

**A bound control** does not run in `npm start`: the harness has no query for its data-set. Open the finished bundle in a plain page whose script plays the host. `dev/index.html`:

```html
<!doctype html>
<html>
<head><meta charset="utf-8" /><title>Shipments</title></head>
<body style="margin: 0; font-family: 'Segoe UI', sans-serif">
    <div id="root" style="height: 100vh; display: flex; flex-direction: column"></div>
    <script src="host.js"></script>
    <script src="../out/controls/ShipmentGrid/bundle.js"></script>
</body>
</html>
```

`dev/host.js`; change the first part to your table:

```js
//what your control is given: the table, the view's columns and the bindings
const TABLE = { name: 'contoso_shipment', id: 'contoso_shipmentid', primary: 'contoso_name' }
//AttributeType: 2 date, 3 decimal, 5 whole number, 8 money, 11 choice, 14 text
//money is totalled from <name>_base, so give the rows that value too
const COLUMNS = {
    contoso_name: { DisplayName: 'Name', AttributeType: 14, Format: 'Text', FormatName: { Value: 'Text' } },
    contoso_status: { DisplayName: 'Status', AttributeType: 11, OptionSet: [{ Value: 1, Label: 'Open' }, { Value: 2, Label: 'Delivered' }] },
    contoso_deliverby: { DisplayName: 'Deliver by', AttributeType: 2, Format: 'DateOnly', Behavior: 2 },
    contoso_weight: { DisplayName: 'Weight', AttributeType: 3, Precision: 1 },
}
const INPUTS = { EnableEditing: 'true', Height: '100%', Columns: '[{ "name": "contoso_weight", "aggregation": { "aggregationFunction": "sum" } }]' }
const rows = Array.from({ length: 40 }, (_, index) => ({
    contoso_shipmentid: `00000000-0000-0000-0000-${String(index + 1).padStart(12, '0')}`,
    contoso_name: `Shipment ${index + 1}`, contoso_status: index % 3 ? 1 : 2, contoso_deliverby: `2026-05-${String(index % 28 + 1).padStart(2, '0')}`, contoso_weight: 50 * (index % 9 + 1),
}))

const attributes = Object.fromEntries(Object.entries({ [TABLE.id]: { DisplayName: 'Id', AttributeType: 15 }, ...COLUMNS }).map(([name, { DisplayName, AttributeType, OptionSet, ...descriptor }]) => [name, {
    LogicalName: name, DisplayName, AttributeType, OptionSet, IsValidForGrid: true, attributeDescriptor: { IsValidForUpdate: true, IsValidForAdvancedFind: true, ...descriptor },
}]))
const total = (records, column) => {
    const values = records.map(record => record[column.getAttribute('name')]).filter(value => value != null)
    const sum = values.reduce((result, value) => result + value, 0)
    return { sum, avg: sum / values.length, min: Math.min(...values), max: Math.max(...values) }[column.getAttribute('aggregate')] ?? values.length
}
//answers a page, groups and totals; of the filters only "equals", which opening a group needs
const runFetch = fetchXml => {
    const fetch = new DOMParser().parseFromString(fetchXml, 'text/xml').documentElement
    const attribute = (element, name) => element.getAttribute(name)
    const conditions = [...fetch.querySelectorAll('condition[operator=eq]')]
    const found = rows.filter(row => conditions.every(condition => String(row[attribute(condition, 'attribute')]) === attribute(condition, 'value')))
    if (attribute(fetch, 'aggregate') === 'true') {
        const columns = [...fetch.querySelectorAll('entity > attribute')]
        const keys = columns.filter(column => attribute(column, 'groupby') === 'true').map(column => attribute(column, 'name'))
        const groups = Map.groupBy(found, row => JSON.stringify(keys.map(key => row[key])))
        return [...groups.values()].map(records => Object.fromEntries(columns.map(column => [attribute(column, 'alias'), attribute(column, 'groupby') === 'true' ? records[0][attribute(column, 'name')] : total(records, column)])))
    }
    const order = fetch.querySelector('order')
    const direction = order && attribute(order, 'descending') === 'true' ? -1 : 1
    return order ? found.sort((a, b) => (a[attribute(order, 'attribute')] > b[attribute(order, 'attribute')] ? 1 : -1) * direction) : found
}

const names = Object.keys(COLUMNS)
const viewXml = `<fetch count="25"><entity name="${TABLE.name}">${names.map(name => `<attribute name="${name}"/>`).join('')}</entity></fetch>`
window.Xrm = {
    Utility: {
        //a table's list, which needs a Height; for a subgrid 'entityrecord' and the form's table
        getPageContext: () => ({ input: { pageType: 'entitylist', entityName: TABLE.name } }),
        getGlobalContext: () => ({ userSettings: { languageId: 1033 } }),
        getEntityMetadata: async () => ({
            LogicalName: TABLE.name, EntitySetName: `${TABLE.name}s`, PrimaryIdAttribute: TABLE.id, PrimaryNameAttribute: TABLE.primary, DisplayName: 'Shipment', DisplayCollectionName: 'Shipments',
            _entityDescriptor: { AttributeNames: Object.keys(attributes) }, Attributes: { get: name => name ? attributes[name] : Object.values(attributes) },
        }),
        //runs the script a ClientApiFunctionName binding names
        executeFunction: async (_webResource, name, parameters) => name.split('.').reduce((scope, key) => scope[key], window)(...parameters),
    },
    WebApi: {
        retrieveMultipleRecords: async (entity, options) => {
            if (entity !== TABLE.name) {
                //the table's quick find view
                return { entities: entity === 'savedquery' ? [{ fetchxml: viewXml }] : [] }
            }
            const fetchXml = decodeURIComponent(options.match(/fetchXml=([^&]*)/)[1])
            const found = runFetch(fetchXml)
            const count = Number(fetchXml.match(/ count="(\d+)"/)?.[1] ?? 50)
            const end = count * Number(fetchXml.match(/ page="(\d+)"/)?.[1] ?? 1)
            return { entities: found.slice(end - count, end), _totalRecordCount: found.length, fetchXmlPagingCookie: end < found.length ? 'more' : undefined }
        },
        updateRecord: async (entity, id, changes) => {
            console.log('saved', id, changes)
            //throw { message: 'Refused.' } here to see a refused save
            Object.assign(rows.find(row => row[TABLE.id] === id), changes)
            return { id, entityType: entity }
        },
    },
    Navigation: { navigateTo: async page => console.log('opened', page) },
}

const context = {
    parameters: {
        Dataset: {
            loading: false, error: false, records: {}, sortedRecordIds: [], sorting: [],
            columns: names.map((name, order) => ({ name, order, displayName: COLUMNS[name].DisplayName, visualSizeFactor: 150 })),
            paging: { pageSize: 25, pageNumber: 1, setPageSize() { }, loadExactPage() { } }, filtering: { setFilter() { }, clearFilter() { } },
            getViewId: () => 'local', getTitle: () => 'All shipments', getTargetEntityType: () => TABLE.name, setSelectedRecordIds() { }, clearSelectedRecordIds() { }, refresh() { },
        },
        ...Object.fromEntries(Object.entries(INPUTS).map(([name, raw]) => [name, { raw }])),
    },
    //where Power Apps keeps the query of the open view
    factory: { _customControlProperties: { dynamicData: { parameters: { Dataset: { cachedQueryState: { fetchXml: viewXml, searchString: '', key: '1' } } } } }, fireEvent() { }, requestRender() { } },
    mode: { allocatedHeight: -1, allocatedWidth: -1, isVisible: true, contextInfo: {}, trackContainerResize() { }, setControlState: () => true },
    userSettings: { languageId: 1033, userId: '', userName: '', isRTL: false, securityRoles: [] },
    resources: { getString: key => key }, utils: {}, webAPI: window.Xrm.WebApi, navigation: window.Xrm.Navigation, client: {}, device: {}, formatting: {},
}
//the bundle calls this when it has loaded
window.ComponentFramework = {
    registerControl: (_name, Control) => {
        const control = new Control()
        control.init(context, () => { }, {}, document.getElementById('root'))
        control.updateView(context)
    },
}
```

Build, serve the project folder with any static web server and open `/dev/`. Loading, sorting, paging, editing, saving, opening groups and totals work; the filters of the column menu need more operators in `runFetch`. The place of the query (`_customControlProperties…cachedQueryState`) is inside Power Apps and undocumented, so check the control in Power Apps too.

## Pitfalls

- **"The host has no query for the "Dataset" data-set; bind it to a view."** The control runs in the test harness, or the data-set is not bound.
- **A host command says nothing is selected, or acts on too few rows.** `CommandRecords` is not bound, or its view has filters.
- **A binding does nothing.** It is not in the manifest, is misspelt, or `getPcfBoundDatasetGridParameters` is missing in `onConfigureControl`.
- **Sorting or columns set on the provider in `services.observe('provider', …)` are gone.** The view's own come after it. Set columns in `Columns`.
- **The control stays on its skeleton.** The maker's script did not call `setConfig` (`talxis-frontend-packaged-pcf-script.md`).
