# DatasetControl

`DatasetControl` is the frame around a list of records: on every load it calls your `onLoad` for a data provider (and optional views), opens a view, restores how the user left it, and draws the parts you place inside it (view switcher, ribbon, quick find, Edit columns, paging, messages, empty state) around a body that draws the records (a grid, checklist, map, task grid or your own component). Use it whenever a list needs views, search, paging, commands or saved state; do not build that frame yourself.

## Imports

```ts
import {
    Grid, DatasetControl, useDatasetControl, useDataProvider, useDataProviderEvents, useDatasetControlModule, useDatasetControlRegion, useDatasetControlHeader, useCompact, useControlStateStore, createUserQueriesModule, createLocalStorageUserQueriesModule, createDataverseUserQueriesModule, createTalxisUserQueriesModule, App, StateStore, LabelsProvider, WrapCompactProvider, Panel, Map, DATASET_CONTROL_RIBBON_COMMAND_IDS,
} from '@talxis/base-controls'
import type {
    IDatasetControl, IDatasetControlStore, IDatasetControlViewsStore, IDatasetControlView, IDatasetControlViewDefinition,
    IDatasetControlModule, IDatasetControlComponents, IUserQueriesStore, IUserQueryView, IStateDictionary, IRibbon, IRibbonCommand, IDatasetControlRibbon,
} from '@talxis/base-controls'
import { MemoryDataProvider, DataTypes, Operators, Type } from '@talxis/base-controls/data'
```

`TaskGrid.DatasetControl` (a DatasetControl of tasks) is covered in `task-grid.md`.

## Minimal usage

```tsx
import * as React from 'react'
import * as ReactDOM from 'react-dom'
import { Grid, App, createRowSelectionModule, DatasetControl, IDatasetControlViewsStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider, Operators, Type } from '@talxis/base-controls/data'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText },
    { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText },
    { name: 'value', displayName: 'Value', dataType: DataTypes.WholeNone },
]
//kept outside onLoad: every load builds a new provider over the same rows
const DEALS = [
    { dealid: '1', name: 'Contoso rollout', owner: 'Anna', value: 120000 },
    { dealid: '2', name: 'Fabrikam renewal', owner: 'Ben', value: 45000 },
]

const loadDeals = async (): Promise<IDatasetControlViewsStore> => {
    const provider = new MemoryDataProvider({
        dataSource: DEALS,
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal', QuickFindColumns: ['name'] },
        pageSize: 25,
    })
    //what views and Edit columns may pick from
    provider.hooks.availableColumns.add(columns => columns.push(...COLUMNS))
    return {
        provider,
        getViews: async () => [{ id: 'all', name: 'All deals' }, { id: 'big', name: 'Big deals' }],
        getView: async (viewId, provider) => {
            if (viewId === 'big') {
                provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'value', conditionOperator: Operators.GreaterThan.Value, value: '100000' }] })
            }
            return { columns: COLUMNS.map((column, order) => ({ name: column.name, order })) }
        },
    }
}

const Deals = () => <DatasetControl.Root onLoad={loadDeals} height='480px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start><DatasetControl.ViewSwitcher /></DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
            <DatasetControl.EditColumns />
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start><DatasetControl.PageSizeSwitcher /></DatasetControl.Footer.Start>
        <DatasetControl.Footer.End><DatasetControl.Pagination /></DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>

ReactDOM.render(<App><Deals /></App>, document.getElementById('root'))
```

`App` is required once at the app root: it provides the PCF context and the theme every control throws without (`setup.md`).

## API

### `DatasetControl` props (`IDatasetControlProps<TData>`)

| Prop | Type | Default | Notes |
|---|---|---|---|
| `onLoad` | `(control: IDatasetControl<TData>) => IDatasetControlStore<TData> \| Promise<…>` | required | Every load (mount, view switch, reload, retry), behind the skeleton. Return a **new** provider. |
| `children` | `ReactNode` | required | Parts and regions, also inside your own components. Drawn once the load succeeded. |
| `modules` | `IDatasetControlModule[]` | `[]` | Loaded on every load before `onLoad`; duplicate `name` fails the load. |
| `height` | `string` | content height | `'480px'`, or `'100%'` of a parent with its own height. A body grid follows it. |
| `className` | `string` | – | On the control's box. |
| `stateKey` | `string` | – | Keeps state under this key in the nearest state store, outliving unmount; without it, only while mounted. Read once. |
| `destroyProviderOnUnmount` | `boolean` | `true` | `false`: never calls `provider.destroy()`; you own it. |
| `components` | `IDatasetControlComponents` | defaults | Slots, see *Slots*. |
| `onSetup` | `(control) => void` | – | Each load's control, before modules and `onLoad`; subscribe/observe here. |
| `onReady` | `(control) => void` | – | Once per load, when all parts are drawn. |

### What `onLoad` returns (`IDatasetControlStore<TData>`)

| Key | Type | Notes |
|---|---|---|
| `provider` | `IDataProvider` | Required. The one provider every part works on. |
| `getViews` | `() => Promise<IDatasetControlView[]>` | Optional (`IDatasetControlViewsStore`). Without views the provider's own columns show. |
| `getView` | `(viewId, provider) => Promise<IDatasetControlViewDefinition<TData>>` | Required with `getViews`. Set filter/sorting on `provider` here; **return** columns/linking (do not call `setColumns`/`setLinking`). |
| `setDefaultView` | `(viewId) => Promise<void>` | Optional. Needed for `ViewSwitcher enableSetDefault` on host views; `getViews` must then mark that view `default`. |

`IDatasetControlView`: `{ id: string; name: string; group?: { id; name }; default?: boolean; requested?: boolean }`. Ungrouped views are listed under "System views". First view opened when nothing is kept: `requested` → `default` → first user view (user queries module) → first view.

`IDatasetControlViewDefinition<TData>`:

| Key | Type | Notes |
|---|---|---|
| `columns` | `(Pick<IColumn,'name'> & Partial<IColumn>)[]` | Required. Completed from `provider.getAvailableColumns()` (related ones via `linking`); unknown names without `dataType` are dropped. Set `order`, `isHidden`, `visualSizeFactor`, `aggregation`, `grouping`. |
| `linking` | `ILinkEntityExposedExpression[]` | Related entities; related columns are named `alias.column`. Default: provider's own. |
| `grouping` | `{ type: 'nested' \| 'flat' }` | How grouped columns form groups: a level per column (`nested`, the default) or one level per combination (`flat`). |
| `data` | `TData` | Anything else, read back via `control.getView()?.data`. |
| `control` | `IDatasetControlViewControl`: `{ name?: string; parameters?: { [name: string]: unknown } }` | Which control draws the view, and its setup; read via `getView().control`; user views save it. |
| `parameters` | `IDatasetControlViewParameters`: `enableViewSwitcher`, `enableQuickFind`, `enableCommandBar`, `enableEditColumns`, `enablePagination`, `enablePageSizeSwitcher`, `enableRecordCount` (all `boolean?`) | Which parts the view wants; read via `getView().parameters`; user views save it. `DatasetControl` itself draws the parts you place; the PCF entries draw only the parts a view turns on (`pcf.md`). |

### `IDatasetControl<TData>` (the runtime; new for every load)

| Member | Signature | Notes |
|---|---|---|
| `provider` | `IDataProvider` | Throws until `onLoad` returned; earlier use `services.find/observe('provider')`. |
| `store` | `IDatasetControlStore<TData>` | The store `onLoad` returned; throws until it has returned. |
| `getViews()` / `getViewId()` / `getView()` | `IDatasetControlView[]` / `string \| undefined` / `IDatasetControlResolvedView<TData> \| undefined` | `getView()` adds `columns`, `linking`, `grouping`, `data`, `control`, `parameters`. |
| `loadView(viewId)` | `Promise<void>` | Remounts on that view; asks first if there are unsaved changes. |
| `reload()` | `Promise<void>` | Remounts on the current view; asks first. |
| `viewSwitcher`, `ribbon`, `quickFind`, `pagination`, `pageSizeSwitcher`, `editColumns`, `notifications` | fields | The parts; there from `onSetup` on, drawn or not. |
| `controls` | `get/find/has/observe/provide(key, …)` | Child controls drawn inside (`IDatasetControlControlMap`): `grid`, `gantt`; each only while drawn. Reach one through its own `onSetup`; `observe` is for modules. |
| `modules` | `get/find/has/observe` | Loaded modules (`IDatasetControlModuleMap`). |
| `services` | `provider` only | There as soon as `onLoad` hands it over, before the first page. |
| `hooks.surfaces` | `IHookPoint<(surfaces: IDatasetControlSurface[]) => void>` | Panels/dialogs drawn inside the control. |
| `getSurfaces()` | `IDatasetControlSurface[]` | Every surface, in order. |
| `lifecycle` | `events` (`onStatusChanged`, `onRemountRequested`, `onDestroyed`), `getStatus()`, `getError()`, `isDestroyed()`, `remount()`, `waitUntil(promise)` | Status: `initializing` → `rendering` → `ready` / `failed` / `destroyed`. |
| `execute(op, { loading?: { show?, message? }, error?: { title?, rethrow? } })` | `Promise<T>` | Spinner + error dialog; `rethrow: false` resolves `undefined`. |
| `loading` | `show(message?) => hide`, `isLoading()`, `events.onLoadingChanged` | Cover the control for your own work. |
| `executor.events` | `onExecuteFailed(error, title?)` | |
| `getLabels(set)`, `getTheme()`, `getHeight()`, `getViewStateStore(viewId?)` | | |

### What starts a load (each one remounts: new control, modules, parts)

| Trigger | From code | Asks about unsaved changes |
|---|---|---|
| First mount | – | no |
| Pick a view / save a new user view | `control.loadView(id)` | yes |
| Save in Edit columns / close Manage views | `control.reload()` | yes |
| "Try again" on a failed load | `control.lifecycle.remount()` | no |

Searching, paging, page size and ribbon Refresh do **not** remount; they reload the provider (and ask about unsaved changes first).

### Failures

| What fails | Shown as |
|---|---|
| A module's `onLoad`, your `onLoad`, `getView`, or the first page | `components.mountError` in place of the parts: title = `error.message`, Details = `error.cause` or stack, **Try again** reloads the same view. |
| A part throws while rendering | Same error state; Try again re-renders without loading. |
| A later provider load (search, page, `provider.setError(true, msg)`) | A message (id `'provider-error'`) in `DatasetControl.Notifications` until the next good load; invisible without that part. |
| Ribbon first `onLoad` | Error bar in place of the commands, with retry. |
| Ribbon command, later ribbon `onLoad`, user view save/delete, `control.execute` | `components.executeError` (PCF error dialog). |

### React hooks (inside the control)

| Hook | Returns |
|---|---|
| `useDatasetControl<TData>()` | This load's `IDatasetControl`; throws outside a DatasetControl. |
| `useDataProvider()` | The provider, no re-render. |
| `useDataProviderEvents(events)` | The provider; re-renders on the listed events (`'onNewDataLoaded'`, `'onLoading'`, `'onRecordsSelected'`, `'onRecordColumnValueChanged'`, …). |
| `useDatasetControlModule(name)` | A loaded module; throws if not loaded. |
| `useDatasetControlRegion()` | `'start' \| 'end' \| undefined` (side of header/footer). |
| `useDatasetControlHeader()` | Inside the header: `{ showOnly(), showAll() }` to give the header to one part; else `undefined`. |
| `useCompact()` | Whether the header is compact (too narrow). |
| `useControlStateStore(stateKey)` | An `IStateStore` scoped under the current view's state (per view). |

## Parts and layout

Regions: `DatasetControl.Header` (`.Start`, `.End`), `.Body`, `.Footer` (`.Start`, `.End`); each takes `children`, `className`, `components`. Any part (or your own content) works in any region, in written order; anything between regions (e.g. `Notifications`) sits there. `Start`/`End` set alignment. When the header's parts no longer fit on one line it turns compact: ribbon and Edit columns show icons, quick find becomes a search button; the footer's `End` wraps.

| Part | Props (besides `components`) | Runtime field |
|---|---|---|
| `DatasetControl.ViewSwitcher` | `enableSetDefault?: boolean`, `children` (e.g. `UserQueries`) | `viewSwitcher`: `getViews()`, `getView()`, `select(id)`, `isSetDefaultEnabled()`, `canSetDefault(id)`, `setDefault(id)`, `hooks.commands` |
| `DatasetControl.Ribbon` | every `IRibbonProps` except `onSetup`/`align`: `onLoad(ribbon)`, `onReady`, `disabled`, `className`; plus `enableSave`, `enableDiscard`, `enableRefresh` (all default `true`) | `ribbon` (`IDatasetControlRibbon`): `hooks.commands` (after the control's own Save, Discard and Refresh, on every load), `reload()`, `services` (`ribbon`: the drawn `IRibbon`; `parameters`: the drawn adapter's latest props) |
| `DatasetControl.QuickFind` | – | `quickFind`: `getQuery()`, `setQuery(q)`, `search()`, `clear()`, `getColumns()`, `isLikeQuery()`, `events.onQueryChanged` |
| `DatasetControl.EditColumns` | – | `editColumns`: `open()`, `close()`, `save()`, `isOpen()`, `getSession()`, `events.onOpenChanged`, `hooks.commands`, `hooks.columnCommands` |
| `DatasetControl.Pagination` | – | `pagination`: `getPageNumber()`, `getPageCount()`, `isPageCountLimited()`, `isLoading()`, `canMovePrevious/Next/Last()`, `moveFirst/Previous/Next/Last()`, `moveTo(n)`, `events.onPagingChanged` |
| `DatasetControl.PageSizeSwitcher` | `pageSizes?: number[]` (default `DEFAULT_PAGE_SIZES` = 25,50,75,100,250), `enableRecordCount?: boolean` (default `true`; `false` leaves the total out), `enablePageSizeChange?: boolean` (default `true`; `false` shows the range as plain text) | `pageSizeSwitcher`: `getPageSize()`, `getPageSizes()`, `setPageSize(n)`, `getRecordRange()` → `{ first, last, total? }`, `isLoading()`, `events.onPageSizeChanged(pageSize)` |
| `DatasetControl.Notifications` | – | `notifications`: `add({ text /*HTML*/, level: 'ERROR'\|'WARNING'\|'INFO'\|'SUCCESS', id?, onDismiss? }) => remove`, `remove(id)`, `getMessages()`, `events.onNotificationsChanged` |
| `DatasetControl.EmptyState` | `children`: what draws the records | none; shows "No records found." when the provider has no records and is not loading |
| `DatasetControl.UserQueries` | – (inside `ViewSwitcher`) | Manage views panel; throws without a user queries module. Its parts: `.ManageViews` (the views as a DatasetControl), `.ManageViewsRibbon`, `.Ui.ManageViewsPanel` (+`.Drawer`, `.CloseButton`) |
| `DatasetControl.Surfaces` | – | none; draws what modules add to `control.hooks.surfaces` (the control already draws it) |
| `DatasetControl.Ui` | plain UI, no runtime | see the tree below |

`DatasetControl` is a namespace of two mirrored trees: the adapters above, and the same parts as plain UI under `.Ui` right after the widget (`DatasetControl.Header.Start` → `DatasetControl.Ui.Header.Start`). The `Ui` tree, with the leaves the slots draw by default (leaf paths in the slots table are under `DatasetControl.Ui`):

```
DatasetControl.Ui
  Container
  Skeleton           .Shimmer
  Header             .Start  .End  .Button (.CommandButton)  .Item  .Items
  Body
  Footer             .Start  .End
  ViewSwitcher
  QuickFind          .Box  .TextField  .CompactButton (.IconButton)
    .Callout         .Popup  .ColumnList (.Description  .Column)  .LikeWarning (.Icon  .Text)
  Pagination         .Button  .PageNumberField (.TextField)
  PageSizeSwitcher   .MenuButton  .RecordCount
  EmptyState         .Icon  .Text
  EditColumns        (a group, no component of its own)
    .Panel           .Drawer  .Commands  .Footer (.SaveButton  .CancelButton)
    .Selector        .Label  .Option
    .ScopeSelector
    .ColumnSelector
    .ColumnList      .Column (.Box  .Text  .Commands)
```

Ribbon specifics: built-in commands (ids in `DATASET_CONTROL_RIBBON_COMMAND_IDS`: `save`, `discard`, `refresh`) come first; Save/Discard only while `provider.isDirty()`. The ribbon re-runs `onLoad` (and hooks) on every selection change and whenever the dirty state flips. Commands are `IRibbonCommand`: `{ id, label, tooltip?, icon?: { name?, url?, only? }, disabled?, onExecute }` or a menu `{ id, label, commands: IRibbonCommand[] }`.

Edit columns: offers `provider.getAvailableColumns()` (plus related entities from `getAvailableRelatedColumns()` as a "column source" picker). Save writes columns/linking to the provider, clears the selection and calls `control.reload()`; the next mount restores them from state, so each view keeps the user's columns.

Body options: `Grid.ClientSide` (child control `grid`), `Checklist` (`fieldMapping: { name, stackRank, completed }`; sort the provider with `sortChecklistProvider(provider, fieldMapping)` in `onLoad`), `Map.Leaflet` / `Map.GoogleMaps` (`fieldMapping: { latitude, longitude }`), a `TaskGrid` + `TaskGantt` inside `TaskGrid.DatasetControl` (see `task-grid.md`), or your own component reading `useDataProviderEvents(['onNewDataLoaded'])` wrapped in `DatasetControl.EmptyState` (grids have their own empty state).

### A part of your own

Any component inside the control can sit among the parts. Read the provider with `useDataProviderEvents`, the side with `useDatasetControlRegion()`, compactness with `useCompact()`:

```tsx
const getTotal = (provider: IDataProvider) => provider.getSelectedRecordIds().reduce((sum, id) => sum + Number(provider.getRecordsMap()[id].getValue('value')), 0)

const SelectedValue = () => {
    const provider = useDataProviderEvents(['onRecordsSelected'])
    return <Text>Selected: {getTotal(provider)}</Text>
}
```

A header button that goes compact with the header: `<DatasetControl.Ui.Header.Button text='Export' iconName='ExcelDocument' onClick={exportAll} />`.

## Extension points

### Slots (`components` keys → slots → render props)

Pass a `Partial`; omitted slots keep their defaults. A slot `onRender<X>` on part `P` defaults to the leaf `DatasetControl.Ui.P.X`; a root `onRender` with wiring defaults to the leaf named after what it draws (listed below); box slots default to `<div {...props} />`. To change the default a little, draw its leaf with changed props: `onRenderButton: props => <DatasetControl.Ui.Pagination.Button {...props} title='Go' />`. A slot draws from its props only and reports actions through its callbacks.

| Where | Key | Slots and render props |
|---|---|---|
| `DatasetControl` | `container` | `onRender(HTMLAttributes<div>)` — the control's box. |
| | `skeleton` | `onRender({ height?, columns?, rowCount?, showHeader?, showFooter? })` |
| | `mountError` | `onRender({ title, details?, onOpenDetails?, onRetry? })` |
| | `loadingOverlay` | `onRender(HTMLAttributes<div>)`, `onRenderSpinner()`, `onRenderText({ className, text })`. |
| | `executeError` | `onRender({ failures: { title, error }[], onDismiss(failure) })`. |
| `Header` | top | `onRender(HTMLAttributes<div>)`; default `<WrapCompactProvider {...props} />` (keep it). |
| `Header.Start/End`, `Body`, `Footer`, `Footer.Start/End` | top | `onRender(HTMLAttributes<div>)`. |
| `ViewSwitcher` | top | `onRender(IUiMenuButtonRenderProps)`, default `<MenuButton {...props} />`: `{ className, text, title?, iconName?, groups: IUiCommandGroup[], selectedKey?, disabled?, isCompact?, menuClassName?, onMenuOpen? }`; groups = views by group, then commands (collected on `onMenuOpen`). |
| `Ribbon` | `commandBar` | `onRender({ className, commands: IUiCommand[], align, imageIconClassName })`. |
| | `shimmer`, `container`, `mountError`, `loadingOverlay`, `executeError` | as for the control. |
| `QuickFind` | top | `onRender({ className, rootRef?, children?, onFocusLeave? })` → `QuickFind.Box`; `onRenderTextField({ className, text, placeholder, disabled, autoFocus, onTextChange(text), onSearch(), onClear?(), onClick(), onBlur() })` → `QuickFind.TextField`. |
| | `compact` | `onRender({ className, text, hasValue, disabled?, onExpand() })` → `QuickFind.CompactButton.IconButton`. |
| | `callout` | `onRender(IUiCalloutRenderProps: { className, anchor, children?, onDismiss? })` → `QuickFind.Callout.Popup`; `likeWarning: { onRender, onRenderIcon({className}), onRenderText({className,text}) }` → `.Callout.LikeWarning.Icon/.Text`; `columnList: { onRender, onRenderDescription({ className, start, operator, end }), onRenderColumn({ className, text, columnName }) }` → `.Callout.ColumnList.Description/.Column`. |
| `EditColumns` | `button` | `onRender({ className, text, iconName, isCompact, disabled?, onClick() })` → `Header.Button.CommandButton`. |
| | `panel` | `onRender({ title, contentRef, children?, footer, onDismiss() })`, `onRenderContent({ className, contentRef, children? })`, `onRenderCommands({ className, commands })`, `footer: { onRender, onRenderSaveButton({ text, disabled?, onSave() }), onRenderCancelButton({ text, onCancel() }) }`; defaults `EditColumns.Panel.Drawer`, `.Commands`, `.Footer.SaveButton/.CancelButton`. |
| | `scopeSelector`, `columnSelector` | `onRender`, `onRenderLabel({ className, text })`, `onRenderSelector({ children })`, `onRenderOption({ className, option, text, tooltip })`; defaults `EditColumns.Selector.Label/.Option`. |
| | `columnList` | `onRender({ className, rootRef, children })`; `column: { onRender({ className, columnName, rootRef, style, dragProps, children }), onRenderText({ className, text }), onRenderCommands({ className, commands }) }` → `EditColumns.ColumnList.Column.Box/.Text/.Commands`. |
| | `errorMessage` | `IErrorMessageBarComponents`: `onRender`, `onRenderTitle`, `onRenderCommands`. |
| `Notifications` | top | `onRenderGroup`, `onRenderMessageBar({ className, variant: 'single'\|'group'\|'child', level, children, actions?, onDismiss? })`, `onRenderMessage({ html })`, `onRenderToggleButton({ className, isUnfolded })`, `onRenderList(IUiCalloutRenderProps)`. |
| `EmptyState` | top | `onRender(HTMLAttributes<div>)`, `onRenderIcon({ className })` → `EmptyState.Icon`, `onRenderText({ className, text })` → `EmptyState.Text`. |
| `Pagination` | top | `onRender`, `onRenderButton({ className, target: 'first'\|'previous'\|'next'\|'last', title, disabled, onMove() })` → `Pagination.Button`, `onRenderPageNumber`, `onRenderPageText`, `onRenderPageCount`; `pageNumberField: { onRender({ className, text, pageNumber, ariaLabel, disabled?, onTextChange(t), onCommit(), onCancel() }) }` → `Pagination.PageNumberField.TextField`. |
| `PageSizeSwitcher` | `menuButton` | `onRender(IUiMenuButtonRenderProps)` — one group holding the sizes; default `<MenuButton {...props} />`. |
| | `recordCount` | `onRender({ className, text })` — drawn instead of the button with `enablePageSizeChange={false}`. |
| `UserQueries` | `manageViewsPanel` | `onRender({ className, title, children?, footer, onDismiss() })`, `onRenderCloseButton({ text, onClose() })`; defaults `DatasetControl.UserQueries.Ui.ManageViewsPanel.Drawer/.CloseButton`. |
| | `manageViews` | `{ datasetControl?: IDatasetControlComponents & { header?, body?, footer?, ribbon?, quickFind?, pagination? }, grid?: IGridComponents }` |

### Hook points (`IHookPoint.add(hook, priority?)` returns its remover; higher priority runs later; hooks mutate in place)

| Hook point | Hook signature |
|---|---|
| `control.viewSwitcher.hooks.commands` | `(commands: IUiCommand[]) => void` — actions under the views; run when the menu opens. |
| `control.ribbon.hooks.commands` | `(commands: IRibbonCommand[]) => void` — after `onLoad`, on every ribbon load. |
| `control.editColumns.hooks.commands` | `(commands: IUiCommand[], session) => void` — commands above the pickers. |
| `control.editColumns.hooks.columnCommands` | `(commands: IUiCommand[], column: IColumn, session) => void` — per chosen column, Remove first. |
| `control.hooks.surfaces` | `(surfaces: { key: string; onRender: () => JSX.Element \| null }[]) => void` |
| `provider.hooks.availableColumns` (client-libraries) | `(columns: IColumn[]) => void` — what views and Edit columns may use. |

Every load builds its parts anew, so add hooks to them in `onSetup`: `control.ribbon.hooks.commands.add(...)`.

`IUiCommand`: `{ key, text, secondaryText?, iconName?, iconUrl?, iconOnly?, title?, disabled?, checked?, destructive?, commands?, onRenderMenu?, onExecute?(p?: { shiftKey }) }`. `destructive: true` draws the command in the error colour: text and icon in the ribbon and its overflow menu, the icon in grid row commands.

### Modules

`IDatasetControlModule<TName>`: `{ name: TName; priority?: number /*lower loads first; same priority loads in parallel*/; onLoad(control, { signal }): T | Promise<T>; onDestroy?(instance) }`. Loaded on every load before `onLoad`; a throw fails the load. What `onLoad` returns is provided under `name`; declare it on `IDatasetControlModuleMap` via `declare module '@talxis/base-controls'`.

User views (`'userQueries'`): **Save as new view**, **Save changes** (on a user view), **Manage views**, and the user's views under "My views" (group `USER_QUERIES_GROUP`). Put `<DatasetControl.UserQueries.Root />` inside `ViewSwitcher`.

| Factory | Parameters |
|---|---|
| every factory | `enableSaveAsNewView`, `enableSaveChanges`, `enableManageViews` (default on), `enableSetDefault` (default **off**; needs the store's `setDefaultView`) |
| `createLocalStorageUserQueriesModule` | `storageKey: string` (one per control) |
| `createDataverseUserQueriesModule` | `entityName`, `table: { name, fieldMapping: { name, layout, returnedTypeCode, isDefault?, description?, recordId? } }`, `recordId?`, `ownerId?` — uses `window.Xrm.WebApi`. |
| `createTalxisUserQueriesModule` | same minus `table` (uses `talxis_userquery`) |
| `createUserQueriesModule` | `createStore: (control) => IUserQueriesStore` (called every load) |

`IUserQueriesStore<TData>`: `getViews(): Promise<{ id, name, default?, requested? }[]>`, `getView(id, provider): Promise<IUserQueryView>`, `createView(name, view): Promise<string>`, `updateView(id, view)`, `setDefaultView?(id | undefined)`, `createManageProvider(): IDataProvider` (one record per view, `name` column; renames hit `onRecordSave`, deletes hit `onRecordsDelete`). `IUserQueryView`: `{ columns: { name, isHidden, isPersistent, order, visualSizeFactor, grouping, aggregation }[], linking?, grouping?, data?, control?, parameters? }`.

Module instance (`control.modules.get('userQueries')` / `useDatasetControlModule('userQueries')`): `saveWithView(key, get, apply?)` → remover (declare `key` on `IUserQuerySavedValueMap`; throws if a key is registered twice; `apply(value, provider)` runs before the first page), `getViews()`, `hasView(id)`, `isSetDefaultEnabled()`, `setDefaultView(id?)`, `getView(id, provider)`, `getManageProvider()`, `deleteViews(ids)`, `events.onManageRequested`.

### Labels

Override strings with `App`'s `labels`, or with `<LabelsProvider labels={{ 'emptyState.noRecordsFound': 'Nothing here' }}>` around one control. Sets: `DATASET_CONTROL_LABELS` (`dataset.unsavedChangesConfirmation`), `VIEW_SWITCHER_LABELS`, `QUICK_FIND_LABELS` (`quickFind.searchPlaceholder` uses `{{ collection }}` = metadata `DisplayCollectionName`), `PAGINATION_LABELS`, `PAGE_SIZE_SWITCHER_LABELS`, `EMPTY_STATE_LABELS`, `EDIT_COLUMNS_LABELS`, `RIBBON_LABELS`, `USER_QUERIES_LABELS`; Czech: `…_CS` or `CZECH_LABELS`.

## Recipes

**Commands for the selected records**
```tsx
const DealsRibbon = () => {
    const provider = useDataProvider()
    const onLoad = (ribbon: IRibbon): IRibbonCommand[] => {
        const ids = provider.getSelectedRecordIds()
        const markWon = async () => {
            const deals = ids.map(id => provider.getRecordsMap()[id])
            deals.forEach(deal => deal.setValue('stage', 4))
            await provider.save(deals)
            await ribbon.reload()
        }
        return ids.length ? [{ id: 'markWon', label: `Mark ${ids.length} as won`, icon: { name: 'Trophy2' }, onExecute: markWon }] : []
    }
    return <DatasetControl.Ribbon onLoad={onLoad} enableRefresh={false} />
}
```
Editing needs grid modules: `<Grid.ClientSide modules={[createRowSelectionModule({ mode: 'multiple' }), createEditingModule()]} />`.

**A message in the bar on every load**
```ts
const onSetup = (control: IDatasetControl) => control.notifications.add({
    id: 'sync', level: 'INFO', text: 'Synced nightly.', onDismiss: () => control.notifications.remove('sync'),
})
```

**A different body per view (view `data`)**
```tsx
interface IViewData { ui: 'map' }
//in getView: return { columns, data: { ui: 'map' } }
const Records = () => {
    const isMap = useDatasetControl<IViewData>().getView()?.data?.ui === 'map'
    return <DatasetControl.EmptyState>
        {isMap ? <Map.Leaflet.Root fieldMapping={{ latitude: 'lat', longitude: 'lng' }} /> : <Grid.ClientSide />}
    </DatasetControl.EmptyState>
}
```
The control remounts per view, so reading the view once is enough. Hide parts that do not apply (e.g. `{!isMap && <DatasetControl.EditColumns />}`).

**Users pick the default view**
```ts
let defaultViewId = 'all'
const onLoad = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createProvider(),
    getViews: async () => VIEWS.map(view => ({ ...view, default: view.id === defaultViewId })),
    getView: async (viewId, provider) => resolveView(viewId, provider),
    setDefaultView: async viewId => { defaultViewId = viewId },
})
//<DatasetControl.ViewSwitcher enableSetDefault />
```

**User views in localStorage, saving sorting/filter/search too**
```tsx
declare module '@talxis/base-controls' {
    interface IUserQuerySavedValueMap {
        sorting: ComponentFramework.PropertyHelper.DataSetApi.SortStatus[]
        searchQuery: string
    }
}
const userViews = createLocalStorageUserQueriesModule({ storageKey: 'app.deals.views' })
const onSetup = (control: IDatasetControl) => control.modules.observe('userQueries', userQueries => {
    userQueries.saveWithView('sorting', () => control.services.find('provider')?.getSorting(), (sorting, provider) => provider.setSorting(sorting))
    userQueries.saveWithView('searchQuery', () => control.services.find('provider')?.getSearchQuery(), (query, provider) => provider.setSearchQuery(query))
})
//<DatasetControl.Root modules={[userViews]} onSetup={onSetup} …><DatasetControl.ViewSwitcher><DatasetControl.UserQueries.Root /></DatasetControl.ViewSwitcher>
```
Dataverse/TALXIS: `createTalxisUserQueriesModule({ entityName: 'account', ownerId: userId })`. Create the module once (module scope or `useMemo`), not per render.

**Your own user views store**
```ts
class ApiViewsStore implements IUserQueriesStore {
    async getViews() { return (await api.list()).map(v => ({ id: v.id, name: v.name })) }
    async getView(viewId: string) { return (await api.get(viewId)).view as IUserQueryView }
    async createView(name: string, view: IUserQueryView) { return (await api.create(name, view)).id }
    async updateView(viewId: string, view: IUserQueryView) { await api.update(viewId, view) }
    createManageProvider() { return new MyViewsManageProvider() } //MemoryDataProvider subclass overriding onRecordSave/onRecordsDelete
}
const userViews = createUserQueriesModule({ createStore: () => new ApiViewsStore() })
```

**Keep state across page reloads**
```tsx
const saved: IStateDictionary = JSON.parse(localStorage.getItem('app.state') ?? '{}')
const store = new StateStore({ state: saved }) //writes into `saved` in place
const persist = () => localStorage.setItem('app.state', JSON.stringify(saved))
//<App stateStore={store}><DatasetControl.Root stateKey='deals' …><Grid.ClientSide stateKey='grid' /></DatasetControl.Root></App>
```
Kept per view: provider columns, linking, sorting, filtering, page, page size, search, selection, plus part state (grid scroll with its own `stateKey`). Call `persist()` after the control unmounts or on a timer (see Pitfalls). Reset: new view `id`, new `stateKey`, or `store.delete('deals')` before mount.

**Run your own work behind the spinner and error dialog**
```ts
await control.execute(() => api.syncToCrm(), { loading: { message: 'Syncing…' }, error: { title: 'Sync failed', rethrow: false } })
```

**Add a command to the view switcher or to Edit columns**
```ts
const onSetup = (control: IDatasetControl) => {
    control.viewSwitcher.hooks.commands.add(commands => commands.push({ key: 'export', text: 'Export view', iconName: 'Download', onExecute: () => exportView(control) }))
    control.editColumns.hooks.commands.add((commands, session) => commands.push({ key: 'clear', text: 'Remove all', iconName: 'Clear', onExecute: () => session.getColumns().forEach(column => session.removeColumn(column.name)) }))
}
```

**A panel of your own (module + surface)**
```tsx
declare module '@talxis/base-controls' {
    interface IDatasetControlModuleMap { help: { open(): void } }
}
const helpModule: IDatasetControlModule<'help'> = {
    name: 'help',
    onLoad: control => {
        let setOpen: (open: boolean) => void = () => undefined
        const HelpPanel = () => {
            const [isOpen, setIsOpen] = React.useState(false)
            React.useEffect(() => { setOpen = setIsOpen }, [])
            return <Panel isOpen={isOpen} onDismiss={() => setIsOpen(false)} headerText='Help'>…</Panel>
        }
        control.hooks.surfaces.add(surfaces => surfaces.push({ key: 'help', onRender: () => <HelpPanel /> }))
        control.viewSwitcher.hooks.commands.add(commands => commands.push({ key: 'help', text: 'Help', iconName: 'Help', onExecute: () => setOpen(true) }))
        return { open: () => setOpen(true) }
    },
}
```

**Restyle pieces (Fluent v8)**
```tsx
<DatasetControl.EmptyState components={{ onRenderText: props => <Text className={props.className}>Nothing matches. Try another search.</Text> }} />
<DatasetControl.QuickFind components={{ callout: { columnList: { onRenderColumn: props => <Text className={props.className}>{props.text} ({props.columnName})</Text> } } }} />
<DatasetControl.Root components={{ skeleton: { onRender: props => <DatasetControl.Ui.Skeleton.Shimmer {...props} columns={['2 1 0', '1 1 0']} showFooter={false} /> } }} onLoad={onLoad}>…</DatasetControl.Root>
```

**Fluent UI v9 parts**
```tsx
import { FluentProvider, webLightTheme, Input, Button } from '@fluentui/react-components'
const control: IDatasetControlComponents = {
    //v9 needs its provider around every part and popup
    container: { onRender: props => <FluentProvider theme={webLightTheme} style={{ display: 'contents' }}><div {...props} /></FluentProvider> },
}
const quickFind: React.ComponentProps<typeof DatasetControl.QuickFind>['components'] = {
    onRenderTextField: props => <Input className={props.className} value={props.text} placeholder={props.placeholder} disabled={props.disabled}
        onChange={(_, data) => props.onTextChange(data.value)} onKeyDown={e => e.key === 'Enter' && props.onSearch()}
        onClick={props.onClick} onBlur={props.onBlur} contentAfter={<Button size='small' appearance='transparent' onClick={props.onSearch}>Search</Button>} />,
}
//<DatasetControl.Root components={control} …><DatasetControl.QuickFind components={quickFind} />
```
`ViewSwitcher`/`PageSizeSwitcher` slots get `IUiMenuButtonRenderProps` (`groups`, `selectedKey`, `onMenuOpen`) for a v9 `Menu`; panels (`EditColumns.panel`, `UserQueries.manageViewsPanel`) map to `OverlayDrawer`. Icons arrive as Fluent v8 names (`'Save'`); map them to v9 icons or draw v8 `<Icon iconName>`.

## Pitfalls

- **No `App` around the app** → controls throw (error dialog, Try-again details and Manage-views delete confirm use the PCF context). Wrap the app once in `App`.
- **One provider reused across loads** → the control destroys it on view switch, reload, failed load and unmount. Create it inside `onLoad`, keep raw rows outside. To share it, `destroyProviderOnUnmount={false}` and destroy it yourself.
- **`provider.setColumns`/`setLinking` in `getView`** → overwritten. Return `columns`/`linking`; set only filter, sorting, etc. on the provider.
- **View column missing** → a column the provider does not offer is dropped (console warning). Offer it via `provider.hooks.availableColumns` or give it a `dataType`.
- **Filter/sort by an unlisted column** → list it in the view with `isHidden: true`.
- **View changed in code, users still see old columns/sort** → kept state wins over the view. New view `id`, new `stateKey`, or `store.delete(stateKey)` before mount.
- **`control.provider` throws in `onSetup` or a module's `onLoad`** → use `control.services.observe('provider', …)` / `services.find('provider')`.
- **Stale control ref** → every load is a new `IDatasetControl`; store refs and subscriptions in `onSetup` (`onSetup={c => { ref.current = c }}`), and add part hooks there too.
- **Content must show while loading** → children are replaced by the skeleton while loading and by the error on failure; put page titles and outside buttons outside `<DatasetControl.Root>`.
- **Later load errors invisible** → render `<DatasetControl.Notifications />`.
- **Notification `text` is HTML** → escape untrusted text (only the provider error is escaped).
- **`ViewSwitcher enableSetDefault` without `store.setDefaultView`** → "Set as default" still shows and fails in an error dialog. Implement `setDefaultView` and mark that view `default` in `getViews`.
- **A user view opens instead of the first host view** → with the user queries module, the first user view outranks the first host view unless a host view is `default`/`requested`.
- **User view loses sort/filter/search/`data`** → it saves only columns, linking, grouping, `control`, `parameters` and `saveWithView` values; register `saveWithView` per key in `onSetup` via `control.modules.observe('userQueries', …)`.
- **`DatasetControl.UserQueries` throws** → add a user queries module to `modules`.
- **Modules recreated every render** → define them at module scope or in `useMemo`.
- **Unsaved-changes prompt / new view name are `window.confirm` / `window.prompt`** → only the wording changes, via labels `dataset.unsavedChangesConfirmation`, `userQueries.viewName`.
- **Persisting on `beforeunload` misses the open view** → its provider state is written when its mount goes (switch, reload, unmount); the view id is kept at once.
- **Replaced `Header` `onRender`** → still render `WrapCompactProvider`, or the header never turns compact.
- **`height='100%'` collapses** → give the parent a height.
- **Surface never shows** → add surfaces from a module's `onLoad` or `onSetup`; the surface component owns its open state.
- **`useDataProviderEvents` list changed later** → it is read once at mount.
