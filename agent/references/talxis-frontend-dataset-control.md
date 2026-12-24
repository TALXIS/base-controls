# DatasetControl: the list around the records

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers `DatasetControl`: loading a list, its header and footer, quick find, paging, selection, unsaved changes, failures, opening records, and its runtime and slots.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

`DatasetControl` loads one data provider and gives it to everything drawn inside: the view switcher, ribbon, quick find, paging, and the grid, map or component in the body. Read this file for any page that shows a list. Views and Edit columns in depth: `talxis-frontend-views.md`. The rows: `talxis-frontend-grid.md`. Where the data comes from and is saved to: `talxis-frontend-data.md`.

## A complete list page

```tsx
import ReactDOM from 'react-dom'
import { mergeStyles } from '@fluentui/react'
import { App, createFilteringModule, createRowSelectionModule, createSortingModule, DatasetControl, Grid } from '@talxis/frontend'
import type { IDatasetControlView, IDatasetControlViewDefinition, IDatasetControlViewsStore } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, MemoryDataProvider, Operators, Type } from '@talxis/frontend/data'
import type { IColumn, IDataProvider } from '@talxis/frontend/data'

const WON = 3

const DEALS = [
    { dealid: 'd1', name: 'Contoso renewal', stage: 1, value: 12000, closedate: '2027-01-20' },
    { dealid: 'd2', name: 'Fabrikam rollout', stage: 2, value: 31500, closedate: '2027-02-05' },
    { dealid: 'd3', name: 'Northwind pilot', stage: 3, value: 8000, closedate: '2026-12-11' },
]

const DEAL_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, visualSizeFactor: 260 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Negotiate', Color: '#c19c00' },
        { Value: 3, Label: 'Won', Color: '#107c10' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
]

const createDealsProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: DEALS,
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal', QuickFindColumns: ['name'] },
        pageSize: 25,
    })
    //what the views and Edit columns pick their columns from
    provider.hooks.availableColumns.add(columns => columns.push(...DEAL_COLUMNS))
    return provider
}

const VIEWS: IDatasetControlView[] = [
    { id: 'open', name: 'Open deals', default: true },
    { id: 'all', name: 'All deals' },
]

const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    if (viewId === 'open') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'stage', conditionOperator: Operators.DoesNotEqual.Value, value: String(WON) }] })
        provider.setSorting([{ name: 'closedate', sortDirection: 0 }])
    }
    //width, total and metadata come from the available column of that name
    return { columns: DEAL_COLUMNS.map(column => ({ name: column.name })) }
}

const loadDeals = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createDealsProvider(),
    getViews: async () => VIEWS,
    getView,
})

const gridModules = [createRowSelectionModule({ mode: 'multiple' }), createSortingModule(), createFilteringModule()]

const Deals = () => <DatasetControl.Root onLoad={loadDeals} height='100%'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
            <DatasetControl.EditColumns />
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={gridModules} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <DatasetControl.PageSizeSwitcher />
        </DatasetControl.Footer.Start>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>

const APP_CLASS = mergeStyles({ height: '100%', display: 'flex', flexDirection: 'column' })

ReactDOM.render(<App className={APP_CLASS}><Deals /></App>, document.getElementById('root'))
```

`height='100%'` fills the parent, which needs a height of its own (`talxis-frontend-design.md`, "Fill the window"). A fixed `height='480px'` works anywhere. Without `height` the list is as tall as its records.

## Which parts to place

Only the parts you write are drawn. Each reads the control by itself; none takes the provider as a prop.

| Part | Draws | Needs |
|---|---|---|
| `ViewSwitcher` | The open view's name with a menu of views | `getViews` from `onLoad`. Without views it is an empty button: leave it out |
| `Ribbon` | **Refresh** always; **Save** and **Discard changes** only while something is unsaved; your commands after them | Nothing. Your commands: `onLoad` (`talxis-frontend-ribbon.md`) |
| `EditColumns` | A button with a panel to add, remove and move columns | The provider's available columns (`talxis-frontend-views.md`, "Edit columns") |
| `QuickFind` | The search box | Searchable columns: metadata `QuickFindColumns` (in memory only those in the open view, hidden ones too), or `isPrimary` columns. Without any it is disabled |
| `Notifications` | Messages, and errors of later loads | Place it always: without it a failed search or page shows **nothing** |
| `Body` | The box of the grid, map or your component | One child that draws records |
| `PageSizeSwitcher` | "1 - 25 of 120" with a menu of page sizes (25, 50, 75, 100, 250; own with `pageSizes`) | A `pageSize` on the provider. `MemoryDataProvider` without one shows everything on one page |
| `Pagination` | First, previous, page number, next, last | The same |
| `EmptyState` | "No records found." instead of its children while there are none | Wrap a map or your own component. The grid and the checklist have their own |

- `Header` and `Footer` have `Start` and `End` sides. Any part, or your own component, works on any side, in the order written.
- Quick find searches on Enter or the magnifier, not while typing, and goes to page 1. It says "Search records..."; name the records with the metadata `DisplayCollectionName: 'deals' as never` (a string at run time, whatever its type says).
- When the header gets too narrow, the ribbon and Edit columns show icons only and quick find becomes a button. You do nothing for it. Your own button does the same as `<DatasetControl.Ui.Header.Button text='Export' iconName='Download' onClick={onExport} />`.
- While a load runs a skeleton replaces **all** children, and an error replaces them when it fails. Put a page title or a button that must stay visible outside `DatasetControl.Root`.

## Load: what `onLoad` returns

`onLoad(control)` returns `{ provider }`, or with views `{ provider, getViews, getView, setDefaultView? }` (typed `IDatasetControlStore` and `IDatasetControlViewsStore`). A list with a single view:

```tsx
const loadDeals = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({ dataSource: DEALS, columns: DEAL_COLUMNS, metadata: DEAL_METADATA, pageSize: 25 }),
})
```

- It runs on **every** load: the first one, each change of view, `reload()`, **Try again**. Return a **new** provider each time over data kept outside; the control destroys the provider afterwards. (`destroyProviderOnUnmount={false}` when you must share one, and then you destroy it.)
- Do not call `provider.refresh()`: the control loads the first page.
- Throw to fail the load; the user reads the error's message. An error thrown by the provider's own request reads "Failed to retrieve data. Please contact your system administrator." instead, unless you give it a text (`talxis-frontend-data.md`).
- In `getView` set filter, sorting and page size on the provider, and **return** the columns. `setColumns` there is overwritten.
- `control.provider` throws until `onLoad` has returned.

## Refresh, reload, change view

| Call | Runs `onLoad` again | Keeps |
|---|---|---|
| `control.provider.refresh()` | no | Filter, sorting, search. Goes to **page 1** and clears the selection |
| `paging.loadExactPage(paging.pageNumber)` with `paging = control.provider.getPaging()` | no | The same and the page. Clears the selection. The best refresh after a save |
| `control.reload()` | yes, with the skeleton | Everything below, page and selection included |
| `control.loadView(viewId)` | yes, with the skeleton | What the user last had in **that** view |

Each view remembers its columns (order, width, hidden, grouping, totals), sorting, filter, search, page, page size and selection until the control is unmounted, or longer with a `stateKey` (`talxis-frontend-state.md`).

**What is remembered wins over what `onLoad` and `getView` set.** A filter set there is only the first one: `reload()` with another value in a closure keeps the old filter. To filter from outside, set it on the running provider:

```tsx
const showStage = async (control: IDatasetControl, stage: number) => {
    control.provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'stage', conditionOperator: Operators.Equal.Value, value: String(stage) }] })
    await control.provider.refresh()
}
```

`setFiltering` replaces the whole filter, the view's and the user's included. A variable of conditions is a `ComponentFramework.PropertyHelper.DataSetApi.ConditionExpression[]`. For a list that always belongs to one parent (the deals of an account), give `onLoad` only that parent's rows and remount with `<Deals key={accountId} accountId={accountId} />`.

## Reach the control from the page

Every load builds a new `IDatasetControl`, so keep the latest one from `onSetup`. Inside the control use `useDatasetControl()` and `useDataProvider()` instead.

```tsx
const DealsPage = () => {
    const controlRef = useRef<IDatasetControl>()
    return <>
        <DefaultButton text='Reload' onClick={() => controlRef.current?.reload()} />
        <DatasetControl.Root onLoad={loadDeals} height='480px' onSetup={control => { controlRef.current = control }}>
            <DatasetControl.Body><Grid.ClientSide /></DatasetControl.Body>
        </DatasetControl.Root>
    </>
}
```

`onSetup` runs before the data is there; `onReady` runs once per load, after everything is drawn. In `onSetup` reach the provider with `control.services.observe('provider', provider => { … })`.

## Unsaved changes

Edits live on the provider's records until they are saved. Before an action would throw them away the control asks "This action will discard all unsaved changes. Would you like to continue?". OK discards them and goes on; Cancel leaves everything as it is.

| | Actions |
|---|---|
| **Asks** | Another view, another page, page size, quick find, sorting, filtering, grouping or totals in the grid, **Refresh**, saving Edit columns, saving a new view, closing Manage views; from code `control.reload()`, `control.loadView()`, `provider.refresh()` and `loadExactPage()` |
| **Keeps, without asking** | Selecting, opening a record, opening Edit columns, resizing and moving columns, a refused save, your ribbon commands |
| **Drops, without asking** | Unmounting the list: another page of your app, a new `key`, closing the tab. Also **Discard changes** in the ribbon |

- After Cancel the promise of `reload()` or `refresh()` still resolves; nothing was loaded.
- The question is the browser's own `window.confirm`, also in Power Apps, and dialogs you put into the PCF context do not replace it. Only its text can change: label `dataset.unsavedChangesConfirmation`.
- With `createEditingModule({ enableAutoSave: true })` there is rarely anything to ask about.

Leaving the page is yours to guard:

```tsx
const useUnsavedChangesGuard = (controlRef: React.RefObject<IDatasetControl | undefined>) => {
    const { navigation } = usePcfContext()
    //no provider while the list loads
    const isDirty = () => !!controlRef.current?.services.find('provider')?.isDirty()

    useEffect(() => {
        const onBeforeUnload = (event: BeforeUnloadEvent) => {
            if (isDirty()) {
                event.preventDefault()
            }
        }
        window.addEventListener('beforeunload', onBeforeUnload)
        return () => window.removeEventListener('beforeunload', onBeforeUnload)
    }, [])

    /** Whether the app may go to another page. */
    return async () => !isDirty() || (await navigation.openConfirmDialog({ title: 'Unsaved changes', text: 'Leave and lose your changes?' })).confirmed
}
```

Call the function it returns in your navigation, before you change the page. Outside Power Apps the dialog is the browser's too, until you follow `talxis-frontend-app.md`, "Dialogs in the app's theme".

## Where failures show

| What fails | What the user sees |
|---|---|
| `onLoad`, `getViews`, `getView`, a module, or the first page | "Something went wrong" with the error's message in place of the list, **Try again** and **Details** |
| A later load: search, page, sorting, refresh | A red message in `DatasetControl.Notifications` until the next good load |
| A refused save | In a grid with editing a red icon at the start of the row; a click on it opens the reasons. In any other body **nothing** |
| A ribbon command that throws, `control.execute` | The error dialog: "The action could not be completed." and the message |
| The ribbon's first `onLoad` | An error bar with **Try again** in place of the commands |

A failed `provider.refresh()` or `loadExactPage()` rejects and also shows in `Notifications`. `provider.save()` and `record.save()` do not: they resolve with `{ recordId, success, errors?: [{ fieldName?, message }] }` for each record, also when a value is invalid or the backend threw. Check `success` whenever you save from code.

**Say above the list why a save was refused.** The icon is easy to miss and scrolls away with its row, so list the reasons in `DatasetControl.Notifications` too. Pass this as `onSetup`:

```tsx
const escapeHtml = (text: string) => text.replace(/[&<>"']/g, character => `&#${character.charCodeAt(0)};`)

const reportRefusedSaves = (control: IDatasetControl) => {
    const getId = (recordId: string) => `save-${recordId}`
    control.services.observe('provider', provider => {
        provider.addEventListener('onAfterRecordSaved', ({ recordId, success, errors = [] }) => {
            control.notifications.remove(getId(recordId))
            if (!success) {
                const name = provider.getRecordsMap()[recordId]?.getNamedReference().name ?? ''
                control.notifications.add({ id: getId(recordId), level: 'ERROR', text: escapeHtml(`${name}: ${errors.map(error => error.message).join(' ')}`) })
            }
        })
        //discarded, or typed back to the saved value
        provider.addEventListener('onRecordColumnValueChanged', record => {
            if (!record.isDirty()) {
                control.notifications.remove(getId(record.getRecordId()))
            }
        })
    })
}
```

A notification's `text` is **HTML**: escape whatever comes from data. Messages with the same `id` replace each other, several fold into one bar, `onDismiss` adds a close button, and all are gone after a reload.

## Open a record in a side panel

A grid opens a record from a click on a value in an `isPrimary` column, or a double click on a row of a grid without the editing module. Take the request over and show a `Form`:

```tsx
import { useRef, useState } from 'react'
import { PanelType } from '@fluentui/react'
import { DatasetControl, Form, Grid, Panel, usePcfContext } from '@talxis/frontend'
import type { IDatasetControl, IDatasetControlStore, IGrid } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'

const DealForm = (props: { deal: IRecord; onSaved: () => void }) => <Form.Root
    onLoad={async () => ({ record: props.deal })}
    onAfterSave={result => { if (result.success) props.onSaved() }}>
    <Form.Ribbon />
    <Form.Notifications />
    <Form.Section cellLabelPosition='Top'>
        <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='value'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
    </Form.Section>
</Form.Root>

export const Deals = (props: { onLoad: () => Promise<IDatasetControlStore> }) => {
    const controlRef = useRef<IDatasetControl>()
    const [deal, setDeal] = useState<IRecord>()
    const { navigation } = usePcfContext()

    const onGridSetup = (grid: IGrid) => {
        //a cell keeps the record of the load before
        grid.events.addEventListener('onDataLoaded', () => grid.services.get('gridApi').redrawRows())
        grid.hooks.openRecord.add(request => {
            //a click on a lookup names another record
            if (request.reference.id.guid === request.record.getRecordId()) {
                request.isHandled = true
                setDeal(request.record)
            }
        })
    }

    const onDismiss = async (event?: { preventDefault: () => void }) => {
        //Fluent's panel closes itself otherwise
        event?.preventDefault()
        //writes text that is still being typed
        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur()
        }
        if (deal?.isDirty()) {
            const { confirmed } = await navigation.openConfirmDialog({ title: 'Discard changes?', text: 'The deal has unsaved changes.' })
            if (!confirmed) {
                return
            }
            deal.clearChanges()
        }
        setDeal(undefined)
    }

    const onSaved = async () => {
        setDeal(undefined)
        const provider = controlRef.current?.provider
        //a load would ask about the other rows' unsaved edits
        if (provider && !provider.isDirty()) {
            await provider.getPaging().loadExactPage(provider.getPaging().pageNumber)
        }
    }

    return <>
        <DatasetControl.Root onLoad={props.onLoad} height='100%' onSetup={control => { controlRef.current = control }}>
            <DatasetControl.Notifications />
            <DatasetControl.Body><Grid.ClientSide onSetup={onGridSetup} /></DatasetControl.Body>
        </DatasetControl.Root>
        <Panel isOpen={!!deal} type={PanelType.medium} headerText={deal?.getNamedReference().name} onDismiss={onDismiss}>
            {deal && <DealForm key={deal.getRecordId()} deal={deal} onSaved={onSaved} />}
        </Panel>
    </>
}
```

- **The form edits the list's own record.** The row changes while the user types, the ribbon's Save and Discard appear, and closing the panel leaves the edits on the row until you call `record.clearChanges()`. That resets only this record and its cells redraw by themselves; no `redrawRows()`.
- A field needs its column on the provider. List it in the view with `isHidden: true` when the grid should not show it.
- A saved record is already up to date in the row. Load the page again only because the new values may change the order, the filter or columns the server works out.
- A refused save stays in the panel, with its reasons in `Form.Notifications`.
- With the list in reach beside the form, give its ribbon `enableSave={false}`: the form misses a save made there.

**A new record** has no row yet, so give the same form a blank one:

```tsx
const createDealDraft = () => createMemoryRecord({
    columns: DEAL_COLUMNS,
    data: { dealid: crypto.randomUUID(), stage: 1 },
    metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name' },
    save: async record => {
        //your API; a throw shows its message in the form
        await createDeal(record.toRawData())
        return { recordId: record.getRecordId(), success: true, fields: [] }
    },
})
```

Open it with `setDeal(createDealDraft())` from a ribbon command and load the list again after the save: `provider.refresh()` over a server, `control.reload()` over `MemoryDataProvider`, whose `onLoad` then reads your new array (`rows = [...rows, row]`, never `push`). More: `talxis-frontend-data.md`, "Show a new record in the list".

## Act on the selected records

`DatasetControl.Ribbon` runs `onLoad` again on every change of the selection:

```tsx
const DealsRibbon = (props: { onNew: () => void }) => {
    const provider = useDataProvider()
    const { navigation } = usePcfContext()

    const deleteDeals = async (ids: string[]) => {
        const { confirmed } = await navigation.openConfirmDialog({ title: 'Delete deals', text: `Delete ${ids.length} selected deals?` })
        if (!confirmed) {
            return
        }
        const { results } = await provider.deleteRecords(ids)
        await provider.refresh()
        const errors = results.filter(result => !result.success).map(result => result.errorMessage)
        if (errors.length > 0) {
            //the ribbon shows it in the error dialog
            throw new Error(errors.join('\n'))
        }
    }

    const onLoad = (): IRibbonCommand[] => {
        //a kept selection can name records that are gone
        const ids = provider.getSelectedRecordIds().filter(id => provider.getRecordsMap()[id])
        const commands: IRibbonCommand[] = [{ id: 'new', label: 'New deal', icon: { name: 'Add' }, onExecute: props.onNew }]
        if (ids.length > 0) {
            commands.push({ id: 'delete', label: 'Delete', icon: { name: 'Delete' }, onExecute: () => deleteDeals(ids) })
        }
        return commands
    }

    return <DatasetControl.Ribbon onLoad={onLoad} />
}
```

- `deleteRecords` does not throw for a refused record. Refresh after it, or the total stays wrong.
- `MemoryDataProvider` leaves the array you gave it alone: take its new one (`deals = provider.getDataSource()`), or the rows are back after the next `onLoad`.
- A change to the selected records: `record.setValue(…)` on each, `await provider.save(records)`, then throw when a result has `success: false`.
- Selecting needs `createRowSelectionModule` in the grid; from code `provider.setSelectedRecordIds(ids)`.

## Draw the records yourself

Anything that reads the provider can be the body. Paging, quick find, views and the ribbon work with it unchanged:

```tsx
import { Text } from '@fluentui/react'
import { Card, DatasetControl, useDataProviderEvents } from '@talxis/frontend'

const DealCards = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded', 'onRecordColumnValueChanged'])
    return <DatasetControl.EmptyState>
        {provider.getRecords().map(deal => <Card.Root key={deal.getRecordId()}>
            <Text>{deal.getFormattedValue('name')}</Text>
            <Text>{deal.getFormattedValue('value')}</Text>
        </Card.Root>)}
    </DatasetControl.EmptyState>
}
```

`useDataProviderEvents` renders again on the named events (add `'onRecordsSelected'` for the selection, `'onLoading'` for `provider.isLoading()`); the list is read at mount. A footer or header part of your own works the same way. More on own bodies: `talxis-frontend-own-control.md`. A different body per view: `talxis-frontend-views.md`.

## `DatasetControl.Root` props

| Prop | Notes |
|---|---|
| `onLoad` | Required; see above. The latest function is used on each load |
| `height`, `className` | `'100%'`, `'480px'`, or left out for the content's height |
| `modules` | Features loaded before `onLoad`, such as users' own views (`talxis-frontend-views.md`). Create them outside the component |
| `stateKey` | Remembers the list after it unmounts. Unique among the app's lists; read at mount |
| `onSetup(control)`, `onReady(control)` | Each load's control, before the load and after everything is drawn |
| `destroyProviderOnUnmount` | Default `true` |
| `components` | Slots `container`, `skeleton`, `mountError`, `loadingOverlay`, `executeError` |

## The control: `IDatasetControl`

| Member | Use |
|---|---|
| `provider`, `store` | The provider, and what `onLoad` returned |
| `getViews()`, `getViewId()`, `getView()`, `loadView(id)`, `reload()` | Views and reloading |
| `quickFind` | `getQuery()`, `setQuery(text)`, `search()`, `clear()`, `getColumns()` |
| `pagination` | `getPageNumber()`, `getPageCount()`, `canMoveNext()`, `moveFirst()`, `movePrevious()`, `moveNext()`, `moveLast()`, `moveTo(page)` |
| `pageSizeSwitcher` | `getPageSize()`, `setPageSize(size)`, `getRecordRange()` → `{ first, last, total? }` |
| `ribbon` | `reload()`, `hooks.commands` |
| `viewSwitcher`, `editColumns` | `talxis-frontend-views.md` |
| `notifications` | `add({ text, level: 'ERROR' \| 'WARNING' \| 'INFO' \| 'SUCCESS', id?, onDismiss? })` → its remover, `remove(id)`, `getMessages()` |
| `execute(work, { loading?: { message? }, error?: { title?, rethrow? } })` | Runs your async work under a spinner, a failure in the error dialog. `rethrow: false` resolves `undefined` instead of throwing |
| `loading.show(message)` | Covers the list; returns the function that uncovers it |
| `controls.find('grid')` | The grid drawn inside, while there is one |
| `services`, `modules`, `hooks.surfaces`, `lifecycle` | `talxis-frontend-extending.md` |

Hooks inside the control: `useDatasetControl()`, `useDataProvider()` (does not render again), `useDataProviderEvents(events)`, `useDatasetControlModule(name)`, `useDatasetControlRegion()` (`'start'`, `'end'` or `undefined`), `useCompact()`.

## Replace what a part draws

Pass `components` to the part; what you leave out keeps its default. The default pieces are under `DatasetControl.Ui`, so change one by drawing it with other props. How slots work: `talxis-frontend-extending.md`.

```tsx
const DealsPagination = () => <DatasetControl.Pagination components={{
    onRenderButton: props => props.target === 'first' || props.target === 'last' ? null : <DatasetControl.Ui.Pagination.Button {...props} />,
}} />
```

| Part | Slots |
|---|---|
| `Root` | `container.onRender`; `skeleton.onRender`; `mountError.onRender({ title, details?, onOpenDetails?, onRetry? })`; `loadingOverlay`; `executeError.onRender({ failures, onDismiss })` |
| `Header`, `Header.Start`, `Header.End`, `Body`, `Footer`, `Footer.Start`, `Footer.End` | `onRender(div props)`. A replaced `Header` must still draw `<WrapCompactProvider {...props} />`, or it never turns compact |
| `ViewSwitcher` | `onRender`, a menu button |
| `Ribbon` | `commandBar`, `shimmer`, `mountError`, `executeError`, `container` (`talxis-frontend-ribbon.md`) |
| `QuickFind` | `onRender`, `onRenderTextField({ text, placeholder, disabled, onTextChange, onSearch, onClear? })`, `compact.onRender`, `callout.onRender`, `callout.columnList`, `callout.likeWarning` |
| `EditColumns` | `button`, `panel`, `scopeSelector`, `columnSelector`, `columnList`, `errorMessage` |
| `Notifications` | `onRenderMessageBar`, `onRenderMessage({ html })`, `onRenderGroup`, `onRenderToggleButton`, `onRenderList` |
| `EmptyState` | `onRender`, `onRenderIcon`, `onRenderText({ className, text })` |
| `Pagination` | `onRender`, `onRenderButton({ target, title, disabled, onMove })`, `onRenderPageNumber`, `onRenderPageText`, `onRenderPageCount`, `pageNumberField.onRender` |
| `PageSizeSwitcher` | `menuButton.onRender`; `recordCount.onRender`, drawn with `enablePageSizeChange={false}` |

Texts change without a slot: label keys such as `emptyState.noRecordsFound`, `pagination.page`, `quickFind.searchPlaceholder` (`talxis-frontend-localization.md`).
