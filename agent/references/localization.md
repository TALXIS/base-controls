# Localization

Every string a control draws is a *label*: a prefixed key such as `'quickFind.searchPlaceholder'` with an English default, declared in a label set with `defineLabels`. A `LabelsProvider` lays strings over everything below it (keys it leaves out fall back to the provider above, then to English), so one provider at the root translates the app and another around one control rewords just it. Dates, numbers and money are not labels: they follow the culture of the PCF context (`PcfContextProvider userSettings`).

## Imports

```ts
import { BASE_CONTROLS_LABEL_SETS, CZECH_LABELS, defineLabels, getDefinedLabelKeys, GRID_LABELS, HUNGARIAN_LABELS, ILabels, ILabelSet, Labels, LabelsOf, LabelsProvider, LabelsService, POLISH_LABELS, QUICK_FIND_LABELS, SWEDISH_LABELS, translateLabels, useLabels, useLabelsService } from '@talxis/base-controls'
import { GANTT_LABELS } from '@talxis/base-controls/gantt'
```

## Minimal usage

```tsx
import React from 'react'
import { AppThemeProvider, ClientSideGrid, createSortingModule, CZECH_LABELS, DatasetControl, LabelsProvider, PcfContextProvider, usePcfContext } from '@talxis/base-controls'
import { DataTypes, MemoryDataProvider } from '@talxis/client-libraries'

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
                { name: 'name', displayName: 'Obchod', dataType: DataTypes.SingleLineText, isPrimary: true },
                { name: 'value', displayName: 'Hodnota', dataType: DataTypes.Currency },
                { name: 'closedate', displayName: 'Uzavření', dataType: DataTypes.DateAndTimeDateOnly },
            ],
            formatting,
        }),
    })
    return <DatasetControl onLoad={onLoad} height='300px'>
        <DatasetControl.Header>
            <DatasetControl.Header.End><DatasetControl.QuickFind /></DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body><ClientSideGrid modules={[createSortingModule()]} /></DatasetControl.Body>
    </DatasetControl>
}

export const App = () => <PcfContextProvider userSettings={{ lcid: 1029, formatInfoCultureName: 'cs-CZ' }}>
    <AppThemeProvider>
        <LabelsProvider labels={OWN_WORDING}>
            <Deals />
        </LabelsProvider>
    </AppThemeProvider>
</PcfContextProvider>
```

## API

| Name | Signature | Notes |
|---|---|---|
| `LabelsProvider` | props `{ labels: Labels } \| { service: LabelsService }`, `children` | `labels` merges over the outer provider; `service` replaces it. Applies to components and to control runtimes mounted below |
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

Keys are `<prefix>.<name>`, e.g. `grid.noRecordsFound`, `gridSorting.sortTextAscending`, `quickFind.searchPlaceholder` (`'Search {{ collection }}...'`), `pageSizeSwitcher.recordTotal` (`'of {{ total }}'`). Open a set's `defaults` to list its keys: `Object.keys(GRID_LABELS.defaults)`.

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

**To switch the whole app to Czech:** `<LabelsProvider labels={CZECH_LABELS}>…</LabelsProvider>` plus `<PcfContextProvider userSettings={{ lcid: 1029, formatInfoCultureName: 'cs-CZ' }}>` for formatting.

**To reword a few strings and keep the rest:**
```tsx
const WORDING = {
    'quickFind.searchPlaceholder': 'Find a deal...',
    'gridSorting.sortNumberAscending': 'Smallest first',
    'pageSizeSwitcher.recordTotal': 'out of {{ total }}',
}
<LabelsProvider labels={WORDING}><Deals /></LabelsProvider>
```

**To reword one control only:** nest a second `LabelsProvider` around it; it merges over the outer one.

**To add a language for the parts you use (type-checked):**
```ts
import { GRID_LABELS, QUICK_FIND_LABELS, translateLabels } from '@talxis/base-controls'

export const GERMAN_LABELS = {
    ...translateLabels(QUICK_FIND_LABELS, { 'quickFind.searchPlaceholder': '{{ collection }} durchsuchen...' }),
    ...translateLabels(GRID_LABELS, { 'grid.noRecordsFound': 'Keine Datensätze gefunden' }),
}
```

**To translate the whole app into a language the library lacks:** every set in `BASE_CONTROLS_LABEL_SETS` has a `defaults` map; translate every key of every set the app draws, not a few. `CZECH_LABELS` is the shape to copy: one `translateLabels(set, { …every key… })` per set, spread into one map. A partial map leaves the rest in English.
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
<PcfContextProvider userSettings={{ lcid: language.lcid, formatInfoCultureName: language.culture }}>
    <LabelsProvider labels={language.labels}>
        {/* remount: built cells and headers keep the old text */}
        <Deals key={language.key} />
    </LabelsProvider>
</PcfContextProvider>
```

**To list every key the app may need translated:** `BASE_CONTROLS_LABEL_SETS.flatMap(set => Object.keys(set.defaults))`.

## Pitfalls

- **Text does not change after switching labels.** Components re-render, but what a control already built (grid cells, headers) keeps its text. Remount with a new `key`.
- **Inline `labels={{ ... }}`** creates a new service each render and re-renders every consumer; define the map at module level or `useMemo` it.
- **`defineLabels` throws "defined twice".** Two sets used the same key with different strings. Prefix every key with the component name.
- **Column, view and option names stay English.** They are data (`displayName`, view `name`, `OptionSet[].Label`); translate them where you define them.
- **Dates/numbers in the wrong format.** Labels do not format values. Set `PcfContextProvider userSettings` and pass `usePcfContext().formatting` to providers.
- **`{{ name }}` shows literally.** `get` renders Liquid only when variables are passed; for a label with placeholders always pass them.
- **Broken placeholders in a translation** render empty. Copy `{{ … }}` and filters verbatim.
- **Not every per-language set constant is a public export** (e.g. `QUICK_FIND_LABELS_PL`, `PCF_FRAME_LABELS`, `RUNTIME_EXECUTE_ERROR_LABELS` are not); use the aggregate `POLISH_LABELS` / `HUNGARIAN_LABELS` / `SWEDISH_LABELS` / `CZECH_LABELS` maps or plain keys.
- **resx tool wrote nothing.** It only writes into `<prefix>.<lcid>.resx` files that already exist, and only keys present as string literals in the given bundle.
