# Upgrade from `@talxis/base-controls` 1.x

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers moving a project from `@talxis/base-controls` 1.x to `@talxis/frontend`: packages, root, imports, and what a typecheck does not see.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

`@talxis/frontend` is version 2 of `@talxis/base-controls` under a new name. Read this file first, then the one file for the area the project uses (table under "Which file next"); a small project needs no more than these two. If nothing is compiled, only a form, a view or a script set up for the ready-made Grid, VirtualDataset or Portal View, go straight to `talxis-frontend-upgrade-packaged-pcf.md`.

## A small page, before and after

```tsx 1.x
import * as React from 'react'
import ReactDOM from 'react-dom'
import { initializeIcons, ThemeProvider } from '@fluentui/react'
import { Decimal, Form, IOnSaveParams, MemoryStrategy } from '@talxis/base-controls'
import { PcfContextProvider, usePcfContext } from '@talxis/base-controls/dist/utils'
import { useControlTheme } from '@talxis/base-controls/dist/hooks'
import { DataTypes, IColumn } from '@talxis/client-libraries'

initializeIcons()

class VisitStrategy extends MemoryStrategy {
    constructor() { super({ onGetColumns: () => COLUMNS, onGetData: () => VISIT, onGetMetadata: () => METADATA }) }
    async onSave(params: IOnSaveParams) { await sendVisit(params.updatedData); return super.onSave(params) }
}

const Page = () => {
    const context = usePcfContext()
    const [price, setPrice] = React.useState<number | null>(12.5)
    const strategy = React.useMemo(() => new VisitStrategy(), [])
    return <>
        <Form.Root strategy={strategy} labels={{ save: 'Send' }}>…</Form.Root>
        <Decimal context={context} parameters={{ value: { raw: price, type: 'Decimal' } }}
            onNotifyOutputChanged={outputs => setPrice(outputs.value ?? null)} />
    </>
}
const Root = () => {
    const theme = useControlTheme(usePcfContext().fluentDesignLanguage)
    return <ThemeProvider theme={theme}><Page /></ThemeProvider>
}
ReactDOM.render(<PcfContextProvider><Root /></PcfContextProvider>, document.getElementById('root'))
```

```tsx
import * as React from 'react'
import ReactDOM from 'react-dom'
import { App, createMemoryRecord, Decimal, Form, usePcfContext } from '@talxis/frontend'
import { DataTypes, type IColumn, type IRecord } from '@talxis/frontend/data'

const COLUMNS: IColumn[] = [
    { name: 'title', displayName: 'Title', dataType: DataTypes.SingleLineText },
    { name: 'visitedon', displayName: 'Visited on', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: 2 } },
]
const VISIT = { visitid: 'v1', title: 'Contoso warehouse', visitedon: '2026-11-18' }
const LABELS = { 'form.save': 'Send' }

const sendVisit = async (changes: { [name: string]: unknown }) => { console.log(changes) }

const saveVisit = async (record: IRecord) => {
    const fields = record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)
    const raw = record.toRawData()
    await sendVisit(Object.fromEntries(fields.map(name => [name, raw[name]])))
    return { recordId: record.getRecordId(), success: true, fields }
}

const loadVisit = async () => ({
    record: createMemoryRecord({
        columns: COLUMNS, data: VISIT, save: saveVisit,
        metadata: { PrimaryIdAttribute: 'visitid', PrimaryNameAttribute: 'title' },
    }),
})

const Page = () => {
    const context = usePcfContext()
    const [price, setPrice] = React.useState<number | null>(12.5)
    return <>
        <Form.Root onLoad={loadVisit}>
            <Form.Notifications />
            <Form.Ribbon />
            <Form.Column>
                <Form.Section label='Visit' layout={{ lg: 2 }}>
                    <Form.Field name='title'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    <Form.Field name='visitedon'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                </Form.Section>
            </Form.Column>
        </Form.Root>
        <Decimal context={context} parameters={{ value: { raw: price, type: 'Decimal' } }}
            onNotifyOutputChanged={outputs => setPrice(outputs.value ?? null)} />
    </>
}

ReactDOM.render(<App labels={{ labels: LABELS }}><Page /></App>, document.getElementById('root'))
```

`App` replaces `PcfContextProvider`, `useControlTheme` with its `ThemeProvider`, and `initializeIcons()`. In a PCF the root is `PcfApp` (`talxis-frontend-upgrade-core.md`, "The root of a PCF").

## Where the usual imports went

Everything comes from `@talxis/frontend`, except the data types and providers, which come from `@talxis/frontend/data`. No other path resolves: every `@talxis/base-controls/dist/…` import moves to the root.

| 1.x | 2.x | How |
|---|---|---|
| `PcfContextProvider` | `App` | In a PCF `PcfApp`. `usePcfContext()` keeps its name |
| `useControlTheme` | `useTheme` | No argument: it reads the theme above. From `@talxis/frontend`, not Fluent |
| `TextField`, `Decimal`, `DateTime`, `OptionSet`, `MultiSelectOptionSet`, `TwoOptions`, `Duration`, `Lookup`, `NestedControlRenderer` | same names | Same parameters and outputs; `translations` props are gone |
| `Form` | `Form` | `strategy` becomes `onLoad`, which returns `{ record }` |
| `MemoryStrategy` | `createMemoryRecord` | `onSave` becomes its `save` |
| `XrmForm` | `Form.Xrm.Root` | |
| `DatasetControl` | `DatasetControl` | `<DatasetControl.Root onLoad>` with the parts you want inside |
| `Grid` | `Grid` | `<Grid.ClientSide modules>` in the body; features are modules, all off until added |
| `CheckList` | `Checklist` | `<Checklist.Root>` in a `DatasetControl` |
| `Map` | `Map` | `<Map.GoogleMaps.Root>` or `<Map.Leaflet.Root>` in a `DatasetControl` |
| `TaskGrid` | `TaskGrid` | `<TaskGrid.DatasetControl>` with `<TaskGrid.Root>`; the descriptor becomes `onLoad` |
| `Notifications` | `NotificationMessageBar` | `<NotificationMessageBar.Root messages>` |
| `LocalizationService` | `defineLabels` | Read with `useLabels(SET)` |
| `DatasetAdapter`, `VirtualDatasetAdapter`, `PcfXrmFormAdapter` | `PcfBoundDatasetEntry`, `PcfVirtualDatasetEntry`, `PcfXrmFormEntry` | A PCF's startup |
| `StackRank`, `ErrorHelper`, `BaseControls` | same names | |

| 1.x import path | 2.x |
|---|---|
| `@talxis/client-libraries` (`MemoryDataProvider`, `DataTypes`, `IColumn`, `IRecord`, `Dataset`, …) | `@talxis/frontend/data`, same names |
| `@talxis/base-controls/dist/legacy/react-components` (`CommandBar`, `Login`, …) | `@talxis/frontend/legacy`, same names. For new code use Fluent UI or the `CommandBar` of `@talxis/frontend` |

A 1.x name that no upgrade file lists: import it from `@talxis/frontend`. If it does not resolve, it was internal; rewrite the code around it with the public parts.

## Do it in this order

1. **Look.** Read `package.json` and list every import: `grep -rnE "@talxis/(base-controls|client-libraries)|@ag-grid-" src`. Work on a branch with a clean tree.
2. **Swap the packages** (next section).
3. **Move the root** to `App` or `PcfApp`. Without one the controls throw.
4. **Move one area at a time**, with its file. Rename imports first; then the constructs the file's recipes show.
5. **Typecheck until clean.** Fix unresolved imports first, they hide the errors behind them. Never silence an error with `any` or `@ts-ignore`; leave a `TODO` where 2.x has no counterpart, and say so in your report. A small difference in look or behaviour that has no option in 2.x goes there too; do not replace a method of a runtime to hide it.
6. **Go through "What the typecheck does not see"** and the same section of the area's file, against the project's code.
7. **Report** what has no counterpart and what to look at in the running app: dates, wording, colours, saving, users' saved columns.

Keep the project's own UI and behaviour; do not add features on the way. Drop a workaround that 2.x makes unnecessary. React 16 or 17 and `@fluentui/react` up to 8.121.5 stay as they are.

## Swap the packages

```bash
npm uninstall @talxis/base-controls @talxis/client-libraries
npm install @talxis/frontend
```

- `@talxis/client-libraries` comes with `@talxis/frontend`, at the version it was built with. A second copy breaks `instanceof` checks and shared caches, so no direct dependency on it stays.
- The grid is drawn by `ag-grid-community` and `ag-grid-enterprise` 36 (1.x: `@ag-grid-community/*` and `@ag-grid-enterprise/*` 31). If the project lists those, remove them and import AG Grid's types from `ag-grid-community`. A licence key bought for 31 may not cover 36.
- **A project that stays on 1.x for now** must pin `@talxis/client-libraries` to `1.2609.2`. 1.x asks for `^1.2609.2`, so an install without a lock file takes 1.2612.1, and the build fails: `Numeral` and `PowerAppsDatasetProvider` are not exported any more. Set a direct dependency on it to the same version.

```json
{ "overrides": { "@talxis/client-libraries": "1.2609.2" } }
```

- **A code app on 1.x** (the `pp-app-code` starter: React 18.3, `@talxis/base-controls` with an `overrides` entry for React) also needs the override renamed and its own PCF context replaced: `talxis-frontend-app.md`.
- **A project on `@talxis/base-controls` 2.x** has the new API already. Replace the package name in `package.json` and in the imports, and it is done.

## What the typecheck does not see

These compile, or were `any` before, and behave differently. Search the project for each.

### Values of records, in every control

| Where | 1.x | 2.x | Do |
|---|---|---|---|
| A date from `record.getValue(name)`, a form field's `getValue()`, `onFieldValueChanged` | Text: `'2026-11-18'`, `'2026-03-05T10:00:00.000Z'` | A `Date` | Drop `split`, `slice`, `===`; compare with `getTime()` |
| A date-only column without `metadata: { Behavior: 2 }` | That day | Midnight in UTC: a day early west of Greenwich, and `toRawData()` gives a time such as `'2026-04-05T22:00:00Z'` | Add `Behavior: 2` to every date-only column that is not loaded from Dataverse |
| A stored time without a zone, `'2026-03-05T10:00:00'` | Local time | UTC | Store `Z` or an offset |
| A single lookup in `toRawData()` and a form's `getData()` | The id in `raw.owner` and in `raw._owner_value` | Only in `raw._owner_value`; `raw.owner` is `null` when emptied | Read `_owner_value`, or `getValue(name)?.[0].id.guid` |
| The lookup's table in raw data | `_owner_@Microsoft.Dynamics.CRM.lookuplogicalname` | `_owner_value@Microsoft.Dynamics.CRM.lookuplogicalname` | Rename the key in mock data and in your own reads |

Numbers, choices (`"2"` as text), multiple choices (`"1,2"`) and lookups as arrays of references are as they were.

### The rest

| Change | Do |
|---|---|
| Without a label set the controls show English. In 1.x fields, grids and maps were Czech or English by the user's language | `App labels={{ labels: CZECH_LABELS }}`; details in `talxis-frontend-upgrade-core.md`, "Labels" |
| `onError` of a form gets `(message, details)`; 1.x gave `(error, message)`. The old handler still compiles and logs the wrong thing | Swap the parameters |
| A grid without modules has no selection, sorting, filtering or editing. In 1.x the first three were on | Add the modules: `talxis-frontend-upgrade-dataset.md` |
| Saving a memory record does not write into the object you gave as `data`. 1.x did | Read the record, or write the values in `save` |
| A context changed by spreading, `formatting: { ...context.formatting, formatInteger }`, loses every other method | `talxis-frontend-upgrade-core.md`, "Change the formatting or another part of the context" |
| `loadTheme(…)` of Fluent does not colour the controls | Give `App` an `appTheme` |
| Columns, sorting and page kept in a PCF's state by 1.x are not read | Users set them again once |

## Changes in the data package

`@talxis/frontend/data` has the names of `@talxis/client-libraries`, with these differences:

| 1.x | 2.x |
|---|---|
| `Numeral` | Gone: `usePcfContext().formatting` formats, its `parser` reads text |
| `PowerAppsDatasetProvider` | Gone: `PcfBoundDatasetEntry` brings the provider |
| `Formatting.Get(culture)` | `usePcfContext().formatting`, or `createFormatting({ formatInfoCultureName: culture })` outside React |
| `new Dataset(provider)` around a provider | Not needed: controls take the provider itself |
| `IColumn` keys `alignment`, `oneClickEdit`, `autoHeight`, `isDraggable`, `type: 'action'` | Settings of the grid's column (`talxis-frontend-upgrade-dataset.md`, "Columns") |
| `record.expressions.ui.…` | Hooks of the grid (`talxis-frontend-upgrade-dataset.md`, "Record expressions") |
| `DatasetConstants.…_COMMAND_ID` | Text ids of your own; the ribbon's built-in ones are in `DATASET_CONTROL_RIBBON_COMMAND_IDS` |
| Provider property `autoSave` | `createEditingModule({ enableAutoSave: true })` |
| Event `onRecordCommandsRetrieved` | Gone |
| `metadata.SavedQueries` of a memory provider | Hidden columns: `isHidden: true` in `columns` |

`addEventListener` of providers, records and emitters returns a function that removes the listener. `onAfterRecordsDeleted` is new: listen to it wherever 1.x code watched for deletes.

## Which file next

| The project uses | Read |
|---|---|
| A PCF's `init`/`updateView`, themes, labels, field controls on their own | `talxis-frontend-upgrade-core.md` |
| `DatasetControl`, `Grid`, cell renderers, `Ribbon`, `CheckList`, `Map`, the dataset adapters | `talxis-frontend-upgrade-dataset.md` |
| `Form`, `XrmForm`, a form strategy, `PcfXrmFormAdapter` | `talxis-frontend-upgrade-form.md` |
| `TaskGrid`, a descriptor, a task strategy or module | `talxis-frontend-upgrade-task-grid.md` |
| Settings or scripts of the ready-made Grid, VirtualDataset, Portal View | `talxis-frontend-upgrade-packaged-pcf.md` |
| The code app starter | `talxis-frontend-app.md` |

After the upgrade, the files listed in `talxis-frontend.md` describe each control as it is.
