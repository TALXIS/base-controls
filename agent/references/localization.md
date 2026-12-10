# Localization

Every string a control draws is a *label*: a prefixed key such as `'quickFind.searchPlaceholder'` with an English default, declared in a label set with `defineLabels`. `App`'s `labels` translate the whole app; a `LabelsProvider` lays strings over one part below it (keys it leaves out fall back to the provider above, then to English), so one around a control rewords just it. Dates, numbers and money are not labels: they follow the culture of the PCF context (`App`'s `userSettings`).

## Imports

```ts
import { App, BASE_CONTROLS_LABEL_SETS, CZECH_LABELS, defineLabels, getDefinedLabelKeys, GRID_LABELS, HUNGARIAN_LABELS, ILabels, ILabelSet, Labels, LabelsOf, LabelsProvider, LabelsService, POLISH_LABELS, QUICK_FIND_LABELS, SWEDISH_LABELS, translateLabels, useLabels, useLabelsService } from '@talxis/base-controls'
import { GANTT_LABELS } from '@talxis/base-controls/gantt'
```

## Minimal usage

```tsx
import React from 'react'
import ReactDOM from 'react-dom'
import { Grid, App, createSortingModule, CZECH_LABELS, DatasetControl, usePcfContext } from '@talxis/base-controls'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

//module level: a new object every render rebuilds the labels service
const OWN_WORDING = {
    ...CZECH_LABELS,
    'quickFind.searchPlaceholder': 'Hledat obchod...',
}

const Deals = () => {
    //values format in the PCF context's culture
    const { formatting } = usePcfContext()
    const onLoad = async () => ({
        provider: new MemoryDataProvider({
            dataSource: [{ dealid: 'd1', name: 'Contoso', value: 4000, closedate: '2026-03-15' }],
            metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal', QuickFindColumns: ['name'] },
            //column names are data: translate them here
            columns: [
                { name: 'name', displayName: 'Obchod', dataType: DataTypes.SingleLineText },
                { name: 'value', displayName: 'Hodnota', dataType: DataTypes.Currency },
                { name: 'closedate', displayName: 'Uzavření', dataType: DataTypes.DateAndTimeDateOnly },
            ],
            formatting,
        }),
    })
    return <DatasetControl.Root onLoad={onLoad} height='300px'>
        <DatasetControl.Header>
            <DatasetControl.Header.End><DatasetControl.QuickFind /></DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body><Grid.ClientSide modules={[createSortingModule()]} /></DatasetControl.Body>
    </DatasetControl.Root>
}

ReactDOM.render(<App userSettings={{ lcid: 1029, formatInfoCultureName: 'cs-CZ' }} labels={{ labels: OWN_WORDING }}>
    <Deals />
</App>, document.getElementById('root'))
```

## API

| Name | Signature | Notes |
|---|---|---|
| `App` | `labels?: Labels`, `userSettings?: { lcid?, formatInfoCultureName? }` and the rest (`setup.md`) | The root of every app: its `labels` lie over the English defaults, its `userSettings` set the culture |
| `LabelsProvider` | props `{ labels: Labels } \| { service: LabelsService }`, `children` | For one part inside the app. `labels` merges over the outer provider (`App`'s included); `service` replaces it. Applies to components and to control runtimes mounted below |
| `useLabels(set)` | `<T>(set: ILabelSet<T>) => ILabels<T>` | The nearest provider's strings for one set |
| `ILabels<T>.get(key, variables?)` | `(key: keyof T, variables?: Record<name, string \| number>) => string` | Variables are required (typed) when the default string contains `{{ name }}` |
| `defineLabels(defaults)` | `<const T extends Labels>(T) => ILabelSet<T>` | Declares a set; throws `The label '<key>' is defined twice.` if another set already defined that key with a different string |
| `translateLabels(set, strings)` | `(ILabelSet<T>, Partial<Record<keyof T, string>>) => Labels` | Type-checks a translation's keys against the set; returns the strings unchanged |
| `useLabelsService()` | `() => LabelsService` | The nearest service, to hand to a runtime |
| `LabelsService` | `new LabelsService(labels?)`; `getLabels(set)`; `merge(labels)` | Resolves `labels[key] ?? set.defaults[key]`, renders Liquid when variables are given |
| `getDefinedLabelKeys()` | `() => string[]` | Every key of every set the bundle loaded (used to read resx) |
| `Labels` | `Record<string, string>` | A flat key → string map |
| `ILabelSet<T>` | `{ readonly defaults: T }` | |
| `LabelsOf<S>` | type | `ILabels` of a set, for typing a field |

### Shipped translations

| Map | Language | LCID in resx |
|---|---|---|
| (defaults) | English | 1033 |
| `CZECH_LABELS` | Czech | 1029 |
| `POLISH_LABELS` | Polish | 1045 |
| `HUNGARIAN_LABELS` | Hungarian | 1038 |
| `SWEDISH_LABELS` | Swedish | 1053 |

Each covers every set, Gantt included. `BASE_CONTROLS_LABEL_SETS: ILabelSet[]` lists every English set.

### Label sets (English; each also has a `_CS` Czech twin)

| Area | Sets |
|---|---|
| DatasetControl parts | `DATASET_CONTROL_LABELS`, `VIEW_SWITCHER_LABELS`, `QUICK_FIND_LABELS`, `PAGINATION_LABELS`, `PAGE_SIZE_SWITCHER_LABELS`, `EMPTY_STATE_LABELS`, `EDIT_COLUMNS_LABELS`, `RIBBON_LABELS`, `USER_QUERIES_LABELS` |
| Grid | `GRID_LABELS`, `GRID_SORTING_LABELS`, `GRID_FILTERING_LABELS`, `FILTER_OPERATORS_LABELS`, `GRID_GROUPING_LABELS`, `GRID_AGGREGATION_LABELS` |
| Task grid / checklist | `TASK_GRID_LABELS`, `TASK_CHECKLIST_LABELS`, `CUSTOM_COLUMNS_LABELS`, `DEPENDENCIES_LABELS`, `LOOKUP_MANY_LABELS`, `TEMPLATES_LABELS`, `CHECKLIST_LABELS` |
| Gantt (`/gantt`) | `GANTT_LABELS`, `LINKS_LABELS`, `MARKERS_LABELS`, `NON_WORKING_DAYS_LABELS`, `TASK_TOOLTIP_LABELS` |
| Form and fields | `FORM_LABELS`, `DATE_TIME_LABELS`, `DURATION_LABELS`, `LOOKUP_LABELS`, `TWO_OPTIONS_LABELS`, `NESTED_CONTROL_RENDERER_LABELS` |
| Shared UI | `ERROR_MESSAGE_BAR_LABELS`, `ERROR_STATE_LABELS`, `LOADING_BOUNDARY_LABELS`, `NOTIFICATION_MESSAGE_BAR_LABELS` |

Keys are `<prefix>.<name>`, e.g. `grid.noRecordsFound`, `gridSorting.sortTextAscending`, `quickFind.searchPlaceholder` (`'Search {{ collection }}...'`), `pageSizeSwitcher.recordTotal` (`'of {{ total }}'`). Every key with its English text is listed in [Every label key](#every-label-key); at runtime, `Object.keys(GRID_LABELS.defaults)`.

### Templates

Label strings are Liquid templates (`liquidjs`): `{{ total }}`, filters such as `{{ count | plus: 1 }}`. Keep every placeholder and filter in a translation.

### Resx tool (`base-controls-labels-resx`)

The package ships `dist/resx/base-controls.<lcid>.resx` (1033, 1029, 1045, 1038, 1053) and a bin that merges the labels your PCF bundle actually uses into its resx files:

```bash
npx base-controls-labels-resx --bundle out/controls/MyControl/bundle.js [--prefix translations] strings
```

For each LCID it rewrites `<folder>/<prefix>.<lcid>.resx` (default prefix `translations`), keeping your own `<data>` entries and replacing every base-controls key with those found in the bundle. A target file that does not exist is skipped with a warning. `PcfRoot` (and so `PcfEntry` frames) reads them back through `context.resources.getString(key)` for every key in `getDefinedLabelKeys()`.

## Extension points

- Your own component's labels: `defineLabels` in `labels/en.ts`, translations with `translateLabels` in `labels/cs.ts`, read with `useLabels`. They then flow through the same `LabelsProvider` and resx pipeline.
- A runtime you write receives strings through `useLabelsService()` → `service.getLabels(SET)`.

## Recipes

**To switch the whole app to Czech:** `<App userSettings={{ lcid: 1029, formatInfoCultureName: 'cs-CZ' }} labels={{ labels: CZECH_LABELS }}>…</App>`. `labels` translate the strings, `userSettings` format dates, numbers and money.

**To reword a few strings and keep the rest:**
```tsx
const WORDING = {
    'quickFind.searchPlaceholder': 'Find a deal...',
    'gridSorting.sortNumberAscending': 'Smallest first',
    'pageSizeSwitcher.recordTotal': 'out of {{ total }}',
}
<App labels={{ labels: WORDING }}><Deals /></App>
```

**To reword one control only:** put a `LabelsProvider` around it inside `App`; it merges over `App`'s `labels`.

**To show one part of a page in another language:** wrap that part in a `LabelsProvider` with the other language's labels, and in a `PcfContextProvider` with its `userSettings` for the values. A nested `PcfContextProvider` builds a sample context of its own; it does not inherit `App`'s.
```tsx
<PcfContextProvider userSettings={{ lcid: 1029, formatInfoCultureName: 'cs-CZ' }}>
    <LabelsProvider labels={CZECH_LABELS}><Deals /></LabelsProvider>
</PcfContextProvider>
```

**To add a language for the parts you use (type-checked):**
```ts
import { GRID_LABELS, QUICK_FIND_LABELS, translateLabels } from '@talxis/base-controls'

export const GERMAN_LABELS = {
    ...translateLabels(QUICK_FIND_LABELS, { 'quickFind.searchPlaceholder': '{{ collection }} durchsuchen...' }),
    ...translateLabels(GRID_LABELS, { 'grid.noRecordsFound': 'Keine Datensätze gefunden' }),
}
```

**To translate the whole app into a language the library lacks:** translate every key in [Every label key](#every-label-key) below, set by set, not a few. `CZECH_LABELS` is the shape to copy: one `translateLabels(set, { …every key… })` per set, spread into one map. A partial map leaves the rest in English. Keep each `{{ … }}` placeholder.
```ts
const keysToTranslate = BASE_CONTROLS_LABEL_SETS.map(set => ({ set, keys: Object.keys(set.defaults) }))
```

**To give your own component labels:**
```tsx
//labels/en.ts
export const INVOICE_LABELS = defineLabels({
    'invoice.title': 'Invoice',
    'invoice.lineCount': 'Lines: {{ count }}',
})
//labels/cs.ts
export const INVOICE_LABELS_CS = translateLabels(INVOICE_LABELS, {
    'invoice.title': 'Faktura',
    'invoice.lineCount': 'Řádky: {{ count }}',
})
//Invoice.tsx
const Invoice = (props: { lines: string[] }) => {
    const labels = useLabels(INVOICE_LABELS)
    return <div>
        <h2>{labels.get('invoice.title')}</h2>
        <span>{labels.get('invoice.lineCount', { count: props.lines.length })}</span>
    </div>
}
```

**To switch language at runtime:**
```tsx
<App userSettings={{ lcid: language.lcid, formatInfoCultureName: language.culture }} labels={{ labels: language.labels }}>
    {/* remount: built cells and headers keep the old text */}
    <Deals key={language.key} />
</App>
```

**To list every key the app may need translated:** `BASE_CONTROLS_LABEL_SETS.flatMap(set => Object.keys(set.defaults))`.

## Pitfalls

- **Text does not change after switching labels.** Components re-render, but what a control already built (grid cells, headers) keeps its text. Remount with a new `key`.
- **Inline `labels={{ ... }}`** creates a new service each render and re-renders every consumer; define the map at module level or `useMemo` it. The same holds for `App`'s `labels`.
- **`defineLabels` throws "defined twice".** Two sets used the same key with different strings. Prefix every key with the component name.
- **Column, view and option names stay English.** They are data (`displayName`, view `name`, `OptionSet[].Label`); translate them where you define them.
- **Dates/numbers in the wrong format.** Labels do not format values. Set `App`'s `userSettings` and pass `usePcfContext().formatting` to providers.
- **`userSettings` ignored in a PCF.** They build the sample context of `App` and `PcfContextProvider`; under `PcfRoot` (`PcfHostContextProvider`) values format in the host user's culture.
- **`{{ name }}` shows literally.** `get` renders Liquid only when variables are passed; for a label with placeholders always pass them.
- **Broken placeholders in a translation** render empty. Copy `{{ … }}` and filters verbatim.
- **Not every per-language set constant is a public export** (e.g. `QUICK_FIND_LABELS_PL`, `PCF_FRAME_LABELS`, `RUNTIME_EXECUTE_ERROR_LABELS` are not); use the aggregate `POLISH_LABELS` / `HUNGARIAN_LABELS` / `SWEDISH_LABELS` / `CZECH_LABELS` maps or plain keys.
- **resx tool wrote nothing.** It only writes into `<prefix>.<lcid>.resx` files that already exist, and only keys present as string literals in the given bundle.

## Every label key

<!-- label-catalog:start -->

40 sets, 249 keys. Generated by `node scripts/generate-label-catalog.mjs` from every `labels/en.ts` in `src`.

#### `CHECKLIST_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `checklist.newItemPlaceholder` | Add an item... |
| `checklist.markItemFinished` | Mark as finished |
| `checklist.deleteItem` | Delete |
| `checklist.confirmDialog.deleteItem.text` | Are you sure you want to delete this item? |

#### `EDIT_COLUMNS_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `editColumns.editColumns` | Edit columns |
| `editColumns.save` | Save |
| `editColumns.cancel` | Cancel |
| `editColumns.scopeSelectorLabel` | Column source |
| `editColumns.columnSelectorPlaceholder` | Add column... |
| `editColumns.customColumnTooltip` | User column |
| `editColumns.unnamed` | (No name) |
| `editColumns.noResults` | No results found. |
| `editColumns.remove` | Remove |
| `editColumns.loading` | Loading... |

#### `EMPTY_STATE_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `emptyState.noRecordsFound` | No records found. |

#### `PAGE_SIZE_SWITCHER_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `pageSizeSwitcher.recordRange` | {{ start }} - {{ end }} |
| `pageSizeSwitcher.recordTotal` | of {{ total }} |
| `pageSizeSwitcher.pageSizeTooltip` | Records per page |

#### `PAGINATION_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `pagination.firstPageTooltip` | First page |
| `pagination.previousPageTooltip` | Previous |
| `pagination.nextPageTooltip` | Next |
| `pagination.lastPageTooltip` | Last page |
| `pagination.page` | Page |
| `pagination.pageCount` | of {{ count }} |
| `pagination.pageNumber` | Page number |

#### `QUICK_FIND_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `quickFind.searchPlaceholder` | Search {{ collection }}... |
| `quickFind.defaultCollectionName` | records |
| `quickFind.leadingWildcardWarning` | For faster results, don't start with an asterisk (*) |
| `quickFind.columnsHintStart` | Apply |
| `quickFind.columnsHintOperator` | begins with |
| `quickFind.columnsHintEnd` | filter on these columns: |

#### `RIBBON_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `ribbon.refresh` | Refresh |
| `ribbon.save` | Save |
| `ribbon.discard` | Discard changes |

#### `DATASET_CONTROL_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `dataset.unsavedChangesConfirmation` | This action will discard all unsaved changes. Would you like to continue? |

#### `VIEW_SWITCHER_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `viewSwitcher.ungroupedViewsHeader` | System views |
| `viewSwitcher.setAsDefault` | Set as default |
| `viewSwitcher.default` | Default |

#### `USER_QUERIES_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `userQueries.myViewsHeader` | My views |
| `userQueries.saveChanges` | Save changes |
| `userQueries.saveAsNewView` | Save as new view |
| `userQueries.manageViews` | Manage views |
| `userQueries.viewName` | Name |
| `userQueries.delete` | Delete |
| `userQueries.confirmDeleteViews` | Do you want to delete the selected views? |
| `userQueries.close` | Close |
| `userQueries.deleteFailed` | The view could not be deleted. |

#### `FORM_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `form.save` | Save |
| `form.saving` | Saving... |
| `form.saved` | Saved! |
| `form.unsavedChanges` | Unsaved changes |

#### `GRID_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `grid.noRecordsFound` | No records found. |
| `grid.valueLocked` | This value cannot be edited. |
| `grid.recordLocked` | This record cannot be edited. |
| `grid.columnLocked` | This column cannot be edited. |
| `grid.recordSaveErrorTitle` | Your changes were not saved |
| `grid.recordSaveErrorDismiss` | Dismiss |

#### `GRID_AGGREGATION_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `gridAggregation.totalNone` | None |
| `gridAggregation.totalAverage` | Average |
| `gridAggregation.totalMaximum` | Maximum |
| `gridAggregation.totalMinimum` | Minimum |
| `gridAggregation.totalSum` | Sum |
| `gridAggregation.totalCount` | Count (including empty values) |
| `gridAggregation.totalCountColumn` | Count |
| `gridAggregation.menuSection` | Totals |

#### `FILTER_OPERATORS_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `filterOperators.contains` | Contains |
| `filterOperators.doesNotContain` | Does not contain |
| `filterOperators.equals` | Equals |
| `filterOperators.doesNotEqual` | Does not equal |
| `filterOperators.containsData` | Contains data |
| `filterOperators.doesNotContainData` | Does not contain data |
| `filterOperators.yesterday` | Yesterday |
| `filterOperators.today` | Today |
| `filterOperators.tomorrow` | Tomorrow |
| `filterOperators.lastSevenDays` | Last 7 days |
| `filterOperators.nextSevenDays` | Next 7 days |
| `filterOperators.lastWeek` | Last week |
| `filterOperators.thisWeek` | This week |
| `filterOperators.lastMonth` | Last month |
| `filterOperators.thisMonth` | This month |
| `filterOperators.on` | On |
| `filterOperators.onOrBefore` | On or before |
| `filterOperators.onOrAfter` | On or after |
| `filterOperators.lastYear` | Last year |
| `filterOperators.thisYear` | This year |
| `filterOperators.lastXDays` | Last X days |
| `filterOperators.nextXDays` | Next X days |
| `filterOperators.lastXMonths` | Last X months |
| `filterOperators.nextXMonths` | Next X months |
| `filterOperators.greaterThan` | Greater than |
| `filterOperators.greaterThanOrEqual` | Greater than or equal to |
| `filterOperators.lessThanOrEqual` | Less than or equal to |
| `filterOperators.lessThan` | Less than |
| `filterOperators.containValues` | Contain values |
| `filterOperators.doesNotContainValues` | Does not contain values |
| `filterOperators.beginsWith` | Begins with |
| `filterOperators.doesNotBeginWith` | Does not begin with |
| `filterOperators.endsWith` | Ends with |
| `filterOperators.doesNotEndWith` | Does not end with |
| `filterOperators.in` | In |
| `filterOperators.notIn` | Not in |
| `filterOperators.between` | Between |
| `filterOperators.notBetween` | Not between |

#### `GRID_FILTERING_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `gridFiltering.filterMenuFilterBy` | Filter By |
| `gridFiltering.apply` | Apply |
| `gridFiltering.clear` | Clear |
| `gridFiltering.menuSection` | Filtering |

#### `GRID_GROUPING_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `gridGrouping.group` | Group |
| `gridGrouping.ungroup` | Ungroup |
| `gridGrouping.maximumGroupChildrenLimitReached` | The maximum limit of {{maxGroupChildren}} child records has been reached. Records above this limit will not be loaded. |
| `gridGrouping.headerTitle` | Group |
| `gridGrouping.menuSection` | Grouping |
| `gridGrouping.expandLevel` | Expand one level |
| `gridGrouping.collapseLevel` | Collapse one level |
| `gridGrouping.expand` | Expand |
| `gridGrouping.collapse` | Collapse |
| `gridGrouping.selectionPartlyLoadedMessage` | A selected group holds more than {{max}} records, so not all of them can be loaded. Expand the group and select its records. |
| `gridGrouping.selectionGroupLimitMessage` | This selection would need more than {{max}} groups loaded. Select fewer groups, or expand a group and select its records. |
| `gridGrouping.selectionLoadingMessage` | Selecting records… |
| `gridGrouping.selectionLoadingCountMessage` | Selecting {{count}} records… |

#### `GRID_SORTING_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `gridSorting.sortTextAscending` | Sort A to Z |
| `gridSorting.sortTextDescending` | Sort Z to A |
| `gridSorting.sortDateAscending` | Sort older to newer |
| `gridSorting.sortDateDescending` | Sort newer to older |
| `gridSorting.sortNumberAscending` | Sort smaller to larger |
| `gridSorting.sortNumberDescending` | Sort larger to smaller |
| `gridSorting.sortTwoOptionsJoint` | to |
| `gridSorting.clear` | Clear |
| `gridSorting.menuSection` | Sorting |

#### `RUNTIME_EXECUTE_ERROR_LABELS` (not exported; translate its keys by name)

| key | English |
|---|---|
| `runtimeExecuteError.title` | The action could not be completed. |

#### `GANTT_LABELS` (`@talxis/base-controls/gantt`)

| key | English |
|---|---|
| `gantt.zoomSlider` | Zoom |
| `gantt.zoomOut` | Zoom out |
| `gantt.zoomIn` | Zoom in |
| `gantt.zoomToFit` | Zoom to fit |
| `gantt.goToToday` | Go to today |
| `gantt.showTask` | Show on timeline |

#### `LINKS_LABELS` (`@talxis/base-controls/gantt`)

| key | English |
|---|---|
| `links.confirmDeleteLink` | Delete the dependency {{ predecessor }} → {{ successor }}? |
| `links.linkStart` |  (start) |
| `links.linkEnd` |  (end) |
| `links.predecessor` | Predecessor |
| `links.successor` | Successor |
| `links.finishToStart` | Finish to start |
| `links.startToStart` | Start to start |
| `links.finishToFinish` | Finish to finish |
| `links.startToFinish` | Start to finish |
| `links.refusedSelf` | A task cannot depend on itself. |
| `links.refusedDuplicate` | These tasks are already linked. |
| `links.refusedCycle` | This link would make a loop. |
| `links.refusedSaving` | Wait until these tasks are saved. |
| `links.refused` | This link cannot be drawn. |

#### `MARKERS_LABELS` (`@talxis/base-controls/gantt`)

| key | English |
|---|---|
| `markers.today` | Today |
| `markers.projectStart` | Project start |
| `markers.projectEnd` | Project end |
| `markers.loadMarkersFailed` | The markers could not be loaded. |

#### `NON_WORKING_DAYS_LABELS` (`@talxis/base-controls/gantt`)

| key | English |
|---|---|
| `nonWorkingDays.hideNonWorkingDays` | Hide non-working days |
| `nonWorkingDays.weekend` | Weekend |
| `nonWorkingDays.loadNonWorkingDaysFailed` | The non-working days could not be loaded. |

#### `TASK_TOOLTIP_LABELS` (`@talxis/base-controls/gantt`)

| key | English |
|---|---|
| `taskTooltip.duration` | Duration |

#### `TASK_GRID_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `taskGrid.settings` | Settings |
| `taskGrid.showHierarchy` | Show hierarchy |
| `taskGrid.hideInactiveTasks` | Hide inactive tasks |
| `taskGrid.expandLevel` | Expand one level |
| `taskGrid.collapseLevel` | Collapse one level |
| `taskGrid.projectLookupAmbiguous` | Several task columns link to the project ({{ columns }}); filter the FetchXML by one of them. |
| `taskGrid.path` | Path |
| `taskGrid.new` | New |
| `taskGrid.edit` | Edit |
| `taskGrid.delete` | Delete |
| `taskGrid.addChild` | Add a subtask |
| `taskGrid.confirmDeleteTasks` | Do you want to delete {{ names }}? |
| `taskGrid.confirmDeleteTaskWithSubtasks` | Do you want to delete {{ names }} and its subtasks ({{ count }})? |
| `taskGrid.confirmDeleteTasksWithSubtasks` | Do you want to delete {{ names }} and their subtasks ({{ count }})? |
| `taskGrid.tasksCannotBeDeleted` | The selected tasks cannot be deleted. |
| `taskGrid.taskCannotBeDeleted` | This task cannot be deleted. |
| `taskGrid.deleteTasksFailed` | Some tasks were not deleted. |
| `taskGrid.openingTasks` | Opening tasks... |
| `taskGrid.deletingTasks` | Deleting tasks... |
| `taskGrid.movingTask` | Moving task... |
| `taskGrid.openingRecord` | Opening record... |
| `taskGrid.createTaskFailed` | The task could not be created. |
| `taskGrid.openTasksFailed` | The tasks could not be opened. |
| `taskGrid.moveTaskFailed` | The task could not be moved. |
| `taskGrid.moveRefusedSorted` | Sort by the task order to move tasks. |
| `taskGrid.moveRefusedFlatList` | Show the hierarchy to move tasks. |
| `taskGrid.moveRefusedLocked` | This task is locked and cannot be moved. |
| `taskGrid.moveRefusedPending` | Wait until this task is created. |
| `taskGrid.moveRefusedSaving` | Wait until this task is saved. |
| `taskGrid.moveRefusedOwnSubtree` | A task cannot be moved under itself. |
| `taskGrid.moveRefusedParentLocked` | The task cannot be moved under a locked task. |
| `taskGrid.moveRefusedParentPending` | Wait until the new parent task is created. |
| `taskGrid.moveRefusedParentSaving` | Wait until the new parent task is saved. |
| `taskGrid.openRecordFailed` | The record could not be opened. |

#### `CUSTOM_COLUMNS_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `customColumns.addCustomColumn` | Add custom column |
| `customColumns.editCustomColumn` | Edit custom column |
| `customColumns.deleteCustomColumn` | Delete custom column |
| `customColumns.confirmColumnDelete` | Do you want to delete this column and its values in every task? |
| `customColumns.customColumnsFailed` | The custom column could not be changed. |
| `customColumns.loadCustomColumnsFailed` | The custom column values could not be loaded. |
| `customColumns.newColumnName` | Custom column {{ number }} |
| `customColumns.yes` | Yes |
| `customColumns.no` | No |

#### `DEPENDENCIES_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `dependencies.predecessors` | Predecessors |
| `dependencies.successors` | Successors |
| `dependencies.dependenciesFailed` | The dependency could not be saved. |
| `dependencies.loadDependenciesFailed` | The dependencies could not be loaded. |

#### `LOOKUP_MANY_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `lookupMany.noRecordsFound` | No records found. |
| `lookupMany.loading` | Loading... |
| `lookupMany.loadLookupManyFailed` | The related records could not be loaded. |
| `lookupMany.remove` | Remove {{ name }} |

#### `TASK_CHECKLIST_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `taskChecklist.checklist` | Checklist |
| `taskChecklist.loadChecklistFailed` | The checklists could not be loaded. |

#### `TEMPLATES_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `templates.task` | Task |
| `templates.fromTemplate` | From template |
| `templates.saveAsTemplate` | Save as template |
| `templates.searchTemplates` | Search templates |
| `templates.noTemplates` | No templates found |
| `templates.name` | Name |
| `templates.savingTemplate` | Saving template... |
| `templates.creatingTasks` | Creating tasks from template... |
| `templates.templatesFailed` | The template could not be used. |

#### `DATE_TIME_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `dateTime.time` | Time |
| `dateTime.goToToday` | Go to today |
| `dateTime.invalidTimeInput` | Invalid time format. |

#### `DURATION_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `duration.minuteWords` | min, minute, minutes |
| `duration.hourWords` | hour, hours |
| `duration.dayWords` | day, days |

#### `LOOKUP_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `lookup.search` | Search |
| `lookup.newRecord` | New record |
| `lookup.searching` | Searching... |
| `lookup.noRecordsFound` | No records found |
| `lookup.resultsFrom` | Results from: |
| `lookup.noName` | (No Name) |
| `lookup.placeholder` | Search |
| `lookup.record` | Record |
| `lookup.all` | All |

#### `NESTED_CONTROL_RENDERER_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `nestedControlRenderer.detail` | Detail |
| `nestedControlRenderer.control` | Control |
| `nestedControlRenderer.failedToLoad` | failed to load |

#### `TWO_OPTIONS_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `twoOptions.yes` | Yes |
| `twoOptions.no` | No |

#### `PCF_DATASET_BINDING_LABELS` (not exported; translate its keys by name)

| key | English |
|---|---|
| `pcfDatasetBinding.commandRecordsLimit` | Commands act only on the first {{max}} of the {{count}} selected records. |

#### `PCF_FRAME_LABELS` (not exported; translate its keys by name)

| key | English |
|---|---|
| `pcfFrame.unsavedRecord` | Save the record to see this data. |

#### `ERROR_MESSAGE_BAR_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `errorMessageBar.details` | Details |
| `errorMessageBar.tryAgain` | Try again |

#### `ERROR_STATE_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `errorState.heading` | Something went wrong |
| `errorState.details` | Details |
| `errorState.tryAgain` | Try again |

#### `LOADING_BOUNDARY_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `loadingBoundary.loading` | Loading... |

#### `NOTIFICATION_MESSAGE_BAR_LABELS` (`@talxis/base-controls`)

| key | English |
|---|---|
| `notificationMessageBar.groupedNotificationsSummary` | You have {{ count }} notifications. Select to view them. |

<!-- label-catalog:end -->
