# Extension model

Every control in `@talxis/base-controls` is extended through the same ladder, from cheapest to deepest: **props → `components` (pieces and slots) → hooks → modules → services → parts → events → a runtime of your own**. Climb only as far as the change needs: a slot changes how something *looks*, a hook changes what it *holds or does*, a module packages hooks and state so they can be reused, and a runtime is for a whole new control. The words below (runtime, module, part, service, hook, slot, surface, adapter) have exactly one meaning each in this library.

## Imports

```tsx
import {
    //every adapter and plain UI part is reached through its widget's namespace
    Ribbon, DatasetControl, Grid,
    //hooks, services, events
    HookRegistry, IHookPoint, ServiceRegistry, IServiceRegistry, IServiceLocator, IEventSubscriber, useEventEmitter, useRerender,
    useProvideService, useRuntime, Runtime, RuntimeHost, IRuntime, IRuntimeModule,
    //per-control modules and accessors
    IGridModule, IGrid, useGrid, useGridModule, useGridService, useGridServices, IGridServiceMap, IGridServiceRegistry, HOOK_PRIORITY, GRID_MODULE_PRIORITY,
    IDatasetControl, IDatasetControlModule, useDatasetControl, useDatasetControlModule,
    IMapModule, useMap, useMapModule, IFormModule, useFormV2,
    IGanttModule, useGantt, useGanttModule, useGanttService,
} from '@talxis/base-controls'
import { EventEmitter } from '@talxis/base-controls/data'
```

## Decision table

| I want to … | Use | Rung |
|---|---|---|
| Turn a built-in feature on/off, set a size, alignment, height | A prop (`enableZebra`, `align`, `height`, `disabled`) | 1 |
| Change how one piece looks (icon, text, a wrapper, remove it) | `components.<piece>.onRender…` slot | 2 |
| Restyle a default but keep its behaviour | Slot that draws the default leaf with changed props: `props => <DatasetControl.Ui.Pagination.Button {...props} … />` | 2 |
| Draw a part with no control behind it (own state) | Plain UI: `Ribbon.Ui.*`, `DatasetControl.Ui.*`, `FormV2.Ui`, `TaskGantt.Ui` | 2 |
| Add/remove/disable commands, columns, menu items | `x.hooks.<thing>.add(hook, priority?)` (`ribbon.hooks.commands`, `grid.columns.hooks.definitions`) | 3 |
| Validate a value, lock a row/cell, tint a cell, change a cell's control | Grid hooks: `validation.hooks.result`, `editing.locks.hooks.row/cell`, `cells.hooks.theme/control/loading/commands` | 3 |
| Open a record yourself instead of the provider | `grid.hooks.openRecord.add(request => { request.isHandled = true; … })` | 3 |
| Turn on an optional built-in feature (sorting, editing, user views, map library) | `modules={[create…Module(parameters)]}` | 4 |
| Package hooks + state + UI for reuse | A module of your own (`IGridModule<'name'>` + `declare module` map entry) | 4 |
| Draw something over/inside a control from a module | A *surface*: `grid.hooks.surfaces.add(…)`, `control.hooks.surfaces`, `gantt.hooks.surfaces` | 4–5 |
| Reach the provider, theme, columns, cells from code or a component | Runtime getters: `grid.provider`, `grid.cells`, `useGrid().columns` | 5 |
| Reach what arrives after the runtime is built (AG Grid api, the chart) | Services: `grid.services.observe('gridApi', …)`, `useGridService('gridApi')` | 5 |
| Share an object between your module's pieces | `services.provide(key, service, { onDestroy })` | 5 |
| Drive a part (view switcher, ribbon, quick find, pagination, page size, Edit columns, notifications) | Runtime fields, there from `onSetup` on: `control.quickFind.setQuery(…)`, `control.ribbon.hooks.commands.add(…)`, `control.notifications.add(…)` | 6 |
| Reach the Grid or TaskGantt inside a DatasetControl | Its own `onSetup` (`<Grid.ClientSide onSetup={…} />`); from a module, `control.controls.observe('grid', …)` | 6 |
| Make a runtime of your own reachable from its DatasetControl | `useProvideService(control.controls, key, runtime)` + `declare module` `IDatasetControlControlMap` entry | 6 |
| React to something that happened (data loaded, command ran, status changed) | `x.events.addEventListener('on…', cb)` → returns remover | 7 |
| Run your own code under the control's spinner + error dialog | `runtime.execute(operation, parameters)` | 7/8 |
| A control that must load before it draws, with retry and spinner | Your own `Runtime` in a `RuntimeHost` (`runtime.md`) | 8 |
| Translate or reword built-in strings | `<App labels={{ labels: { 'key': 'text' } }}>`, or `<LabelsProvider labels={…}>` around one part | – |
| Register something globally for good | `define<Thing>(…)` (only `defineLabels`) | – |

Where to put code that extends a mounted control: its `onSetup(runtime)` prop (called for every new runtime, before it loads), or a module's `onLoad(host)`. Both run again on every remount, so whatever they add is added to the new runtime.

---

## 1. Props

Props cover the switches a control was built with. Feature flags are `enable<Feature>` (read back as `is<Feature>Enabled()` on the runtime's settings). Many props are **read once, at mount** (the TSDoc says "read at mount"): `modules`, `enableNavigation`, Grid `rowHeight`; changing them needs a remount. Lifecycle props are the same on every runtime control:

| Prop | Called |
|---|---|
| `onSetup(runtime)` | With each new runtime, before its init: add hooks, subscribe, keep refs. |
| `onLoad(runtime)` | Control-specific load step (Ribbon: returns commands; DatasetControl: returns the store; Grid/Map: awaited after modules). |
| `onReady(runtime)` | Once per mount, when everything it draws is ready. |
| `components` | Slots, see rung 2. |
| `modules` | Modules, see rung 4. |

```tsx
<Ribbon.Root onLoad={loadCommands} align='end' disabled={isReadOnly} onSetup={ribbon => { ribbonRef.current = ribbon }} />
<Grid.ClientSide enableZebra enableOptionSetColors rowHeight={40} modules={[createSortingModule()]} />
```

## 2. `components`: pieces and slots

- A **slot** is a function `(props) => JSX.Element | null` named `onRender…`. `onRender` draws the part's own root element; `onRender<Piece>` draws a piece inside it (`onRenderSpinner`, `onRenderText`, `onRenderMessage`).
- A **piece** is a key of a `components` map that holds another part's slots: `components.commandBar.onRender`, `components.shimmer.onRender`, `components.callout.columnList.onRenderColumn`. A widget nests a part's slots under its key; it is never `onRenderCommandBar` at the widget level.
- **Render props** — what a slot is handed — are typed `I<Component>RenderProps` beside the defaults. Part-level types are not exported: type a part from the namespace, `React.ComponentProps<typeof DatasetControl.Ui.EditColumns.ColumnList.Column.Text>`, or a widget's slots as `React.ComponentProps<typeof DatasetControl.Pagination>['components']`; inside a `components` prop they are inferred. They carry the look as one `className`, the data by name (`commands`, `level`, `descending`), the state (`text`, `disabled`, `isLoading`) and plain callbacks (`onRetry()`, `onDismiss()`, `onToggle()`, `onExecute()`); never a library event signature. A slot can redraw everything from its props alone.
- **Defaults are leaves.** A slot's default is one of three things, and its TSDoc names it:
  - a box: `props => <div {...props} />` (typed `React.HTMLAttributes<…>`; write the element yourself);
  - a shared component passed through unchanged: `props => <MenuButton {...props} />`;
  - a **leaf**: a plain UI part whose props are exactly the slot's render props. `onRender<X>` on part `P` draws `<Widget>.Ui.P.X` (`onRenderButton` on the pagination → `DatasetControl.Ui.Pagination.Button`); a root `onRender` draws a leaf named after what it draws (`Ribbon.Ui.CommandBar.Commands`, `TaskGantt.Markers.Ui.Chip.Label`).
- **The namespace is two mirrored trees.** The widget itself is `<Widget>.Root` (`<DatasetControl.Root>`, `<Map.Leaflet.Root>`), so a bundler keeps only the parts you touch. Adapters read the control: `DatasetControl.Header.Start`. The same path with `.Ui` after the widget is the plain UI that takes props only: `DatasetControl.Ui.Header.Start`. A UI-only sub-part hangs off its parent (`DatasetControl.Ui.QuickFind.Callout.ColumnList`); a module hangs off its host (`Grid.Grouping.Cell`, `Grid.Grouping.Ui.Toggle`, `TaskGantt.Markers.Ui.Chip`, `Map.Leaflet`). Nothing is exported loose: no `<Part>Components` values, no `<Area>Ui<Part>` components.
- **Source names are short; the namespace carries the path.** A part is named after its parent's last word and its own key, at most three words (`DatasetControl.Ui.EditColumns.ColumnList.Column.Text` is `ColumnText` in `…/column/text/ColumnText.tsx`), and attaches its own children: `ListColumn = Object.assign(ListColumnRoot, { Box: ColumnBox, Text: ColumnText, Commands: ColumnCommands })`. A part's class takes the plain name (`ViewSwitcher`, `IViewSwitcher`); `Runtime` is only for classes that extend `Runtime` (`GridRuntime`). An adapter sharing its class's name is `<Part>Adapter`.
- **Merging**: every component does `const components = { ...Defaults, ...props.components }`. Within one piece, a slot you leave out keeps its default; a nested piece is merged by the child part that owns it. Types are `Partial<I…Components>`.

| To | Write |
|---|---|
| Change one prop of the default | `props => <Ribbon.Ui.CommandBar.Commands {...props} align='end' />` |
| Wrap the default | `props => <div title='Commands'><Ribbon.Ui.CommandBar.Commands {...props} /></div>` |
| Replace it | `props => <MyBar commands={props.commands} className={props.className} />` |
| Remove it | `() => null` |
| Use React hooks in it | `props => <MyPiece {...props} />` (a slot is called during render, so it must not call `use…` itself) |

Always start from the default. A replacement loses what the default did for free: the theme, the labels, keyboard handling, the accessible name. Replace a slot only when the piece must look like something else entirely.

The grid's `columnControl` slot is the one handed its default as an argument. Change the props and hand them back:
```tsx
columnControl: {
    onRender: (props, defaultRender) => defaultRender({
        ...props,
        components: { ...props.components, onRenderText: text => <Grid.Ui.ValueRenderer.Text {...text} text={text.isPlaceholder ? text.text : `${text.text} %`} /> },
    }),
}
```

### A new piece from the control's parts

When the control has no slot for what you need, such as a column that is not in the provider, build the piece from the adapters the control is drawn from. Every widget is a namespace of them (`Grid.Cell.*`, `Grid.ColumnHeader.*`, `DatasetControl.Header/ViewSwitcher/QuickFind/Pagination/…`, `Checklist.NameCell`, `TaskGrid.TreeCell`, `FormV2.Tab/Section/Control`, `Map.Popup`). Composed, they keep the control's theme, state and behaviour; only your content is new. Draw that content with the widget's plain `Ui` parts too (`Grid.Ui.ValueRenderer` draws a value the way every cell does).

```tsx
const WeightedCell = (props: IGridCellParams) => <Grid.Cell.Root {...props}>
    <Grid.Cell.Loading>
        <Grid.Cell.Control><WeightedValue /></Grid.Cell.Control>
    </Grid.Cell.Loading>
</Grid.Cell.Root>

const WeightedValue = () => {
    const record = useGridCell().getRecord()
    const text = usePcfContext().formatting.formatCurrency(Number(record.getValue('value')) * Number(record.getValue('probability')) / 100, 2)
    return <Grid.Ui.ValueRenderer value={{ type: 'text', text }} alignment='right' />
}

columns.hooks.definitions.add(columnDefs => {
    columnDefs.push(columns.createUnboundColDef({ colId: 'weighted', headerName: 'Weighted value', cellRenderer: WeightedCell, context: { alignment: 'right' } }))
})
```

The library builds its own cells this way: `Checklist.NameCell` is `Grid.Cell.Field > Grid.Cell.Renderer` whose `columnControl` hands `Grid.ValueRenderer` changed props. Never write a cell, header or pin from raw markup or from AG Grid's `ICellRendererParams`.

Module factories take `components` for what the module draws: `createSortingModule({ components: { sortIcon: { onRenderIcon: props => … } } })`.

### Four ways to build with the namespace

Composing from adapters, which read the live control:
```tsx
<DatasetControl.Root onLoad={loadTickets} height='600px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
            <DatasetControl.QuickFind />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide modules={[createGroupingModule()]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.End><DatasetControl.Pagination /></DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>
```

Composing from plain UI, the same look driven by your own state:
```tsx
const [page, setPage] = useState(1)

<DatasetControl.Ui.Footer>
    <DatasetControl.Ui.Footer.End>
        <DatasetControl.Ui.Pagination pageNumber={page} canMovePrevious={page > 1} canMoveNext={page < pageCount} canMoveLast={page < pageCount} labels={labels}
            onMoveFirst={() => setPage(1)} onMovePrevious={() => setPage(page - 1)} onMoveNext={() => setPage(page + 1)} onMoveLast={() => setPage(pageCount)} onMoveTo={setPage} />
    </DatasetControl.Ui.Footer.End>
</DatasetControl.Ui.Footer>
```

Overriding a slot but keeping the default, with changed props (a nested piece's slots sit under its key):
```tsx
<DatasetControl.Pagination components={{
    //drop the first and last page buttons, keep the others as they are
    onRenderButton: props => props.target === 'first' || props.target === 'last' ? null : <DatasetControl.Ui.Pagination.Button {...props} />,
}} />
<DatasetControl.QuickFind components={{ onRenderTextField: props => <DatasetControl.Ui.QuickFind.TextField {...props} placeholder='Ticket or customer' /> }} />
```

Box and pass-through slots: write the element or the shared component yourself, `onRender: props => <div {...props} className={css(props.className, styles.mine)} />`, `onRender: props => <MenuButton {...props} iconName='Headset' />`.

Worked example — icon-only commands, a narrower shimmer, a custom mount error:
```tsx
import { ErrorMessageBar, IRibbonComponents, Ribbon } from '@talxis/base-controls'

const components: IRibbonComponents = {
    commandBar: {
        onRender: props => <Ribbon.Ui.CommandBar.Commands {...props} commands={props.commands.map(command => ({ ...command, iconOnly: true, title: command.title ?? command.text }))} />,
    },
    shimmer: {
        onRender: props => <Ribbon.Ui.Shimmer.Bar {...props} width={80} />,
    },
    mountError: {
        onRender: props => <ErrorMessageBar.Root title={`Commands unavailable: ${props.title}`} onRetry={props.onRetry} />,
    },
}

export const Commands = () => <Ribbon.Root onLoad={loadCommands} components={components} />
```

Nested pieces (DatasetControl quick find → its callout → its column list):
```tsx
<DatasetControl.QuickFind components={{ callout: { columnList: { onRenderColumn: props => <Text className={props.className}>{props.text} ({props.columnName})</Text> } } }} />
```

A slot only changes the look. To change *which* commands, columns or menu items exist, use a hook.

## 3. Hooks

A hook point is `IHookPoint<THook>` exposed as `x.hooks.<thing>`:

```ts
interface IHookPoint<THook extends (...args: any[]) => void> {
    /** @param priority Ascending: a higher number runs later. */
    add(hook: THook, priority?: number): () => void
}
```

- A hook **mutates what it is handed and returns nothing**: push to an array, set a field on a result object (`result.isLocked = true`, `request.isHandled = true`, `builder.tint(…)`).
- `priority` defaults to `0`; ascending; equal priorities run in the order added. Every built-in hook runs below 0, in the `HOOK_PRIORITY` bands `core` (-3000), `module` (-2000) and `extension` (-1000): grid modules at `GRID_MODULE_PRIORITY`, TaskGrid at `TASK_GRID_PRIORITY`. So a hook at the default priority sees their results and has the last word; pass a lower number only to run before one.
- `add` returns the **remover**; keep it when the hook lives shorter than the control (returning it from an `observe` effect removes it automatically when the observed object goes).
- Hooks are applied when the owner next computes the result. Most run on every load/render; some owners must be told to re-apply: `ribbon.reload()`, `grid.refreshAgGridOptions()`, `grid.cells.render({ columnNames })`. `validation.hooks.result` and `locks.hooks.column` react to a hook being added or removed by themselves.
- Add hooks in `onSetup` (before the first load) or a module's `onLoad`, not in a React effect after the control is ready.

Common hook points:

| Owner | Hook point | Hook signature (abridged) |
|---|---|---|
| `IRibbon` | `hooks.commands` | `(commands: IRibbonCommand[]) => void` |
| `IGrid` | `hooks.openRecord` / `agGridOptions` / `agGridInitialOptions` / `surfaces` | `(request: IGridOpenRecordRequest)`, `(result: { options })` |
| `grid.columns` | `hooks.definitions` | `(columnDefs: ColDef<IRecord>[]) => void` |
| `grid.cells` | `hooks.control`, `theme`, `loading`, `commands`, `row` | `(result, { record, columnName, … })`; `theme` gets `(builder, parameters)` |
| `grid.rows` | `hooks.height` | `(result: { height }, { record, node })` |
| `grid.validation` | `hooks.result` | `(result: { error, errorMessage }, { record, columnName })` |
| `grid.modules.get('editing').locks` | `hooks.row`, `hooks.cell`, `hooks.column` | `(result: { isLocked }, { record, columnName? })` |
| `grid.theme` | `hooks.agTheme`, `hooks.styles` | `(result: { theme }, fluentTheme)`, `(result: { styles }, fluentTheme)` |

Worked example — rules on a grid, added for every mount:
```tsx
import { Grid, createEditingModule, IGrid } from '@talxis/base-controls'

const onSetup = (grid: IGrid) => {
    grid.hooks.openRecord.add(request => {
        //handled here, so the provider does not open it
        request.isHandled = true
        openSidePanel(request.record.getRecordId())
    })
    grid.validation.hooks.result.add((result, { record, columnName }) => {
        if (columnName === 'discount' && Number(record.getValue('discount')) > 10) {
            result.error = true
            result.errorMessage = 'A discount over 10% needs approval.'
        }
    })
    grid.modules.observe('editing', editing => editing.locks.hooks.row.add((result, { record }) => {
        if (Number(record.getValue('stage')) === 4) result.isLocked = true
    }))
}

<Grid.ClientSide onSetup={onSetup} modules={[createEditingModule()]} />
```

A hook point of your own (for your own runtime or module) is a `HookRegistry`, exposed as `IHookPoint`:
```tsx
type PriceHook = (result: { price: number }, parameters: { quantity: number }) => void

//the public interface shows only IHookPoint
interface IPricing {
    readonly hooks: { readonly price: IHookPoint<PriceHook> }
    getPrice(quantity: number): number
}

class Pricing implements IPricing {
    public readonly hooks = { price: new HookRegistry<PriceHook>() }

    public getPrice(quantity: number): number {
        const result = { price: quantity * 10 }
        this.hooks.price.apply(result, { quantity })
        return result.price
    }
}
```
(`HookRegistry` also has `applyAsync(...)` and takes `{ onChange }` to re-apply when hooks change.)

## 4. Modules

A module is an optional feature a runtime loads on every mount, before its own init, through the `modules` prop. Built-in features ship as factories `create…Module(parameters?)`. A module's `onLoad(host)` gets the control's runtime and returns an *instance* that is then available by the module's `name`.

| Control | `modules` prop type | Module map to augment | Accessors |
|---|---|---|---|
| `Grid.ClientSide` / `Grid.ServerSide` / `Grid.Root` | `IGridModule[]` | `IGridModuleMap` | `grid.modules.get/find/observe`, `useGridModule(name)` |
| `DatasetControl` / `TaskGrid.DatasetControl` | `IDatasetControlModule[]` | `IDatasetControlModuleMap` | `control.modules`, `useDatasetControlModule(name)` |
| `Map` (`Map.Leaflet`, …) | `IMapModule[]` (one named `library`) | `IMapModuleMap` | `map.modules`, `useMapModule(name)` |
| `FormV2` | `IFormModule[]` | `IFormModuleMap` | `form.modules` |
| `TaskGantt` | `IGanttModule[]` | `IGanttModuleMap` | `gantt.modules`, `useGanttModule(name)` |
| Your own `Runtime` | from `getModules()` | your `TModuleMap` | `runtime.modules` |

Built-in factories — Grid: `createClientSideRowModelModule`, `createServerSideRowModelModule` (the row model `Grid.ClientSide` and `Grid.ServerSide` add for you), `createRowSelectionModule`, `createEditingModule`, `createSortingModule`, `createFilteringModule`, `createAggregationModule`, `createGroupingModule`, `createCellRangeSelectionModule`, `createClipboardModule`, `createLicenseModule`, and for a PCF host grid `createInlineRibbonModule` (`pcf.md`). DatasetControl: `createUserQueriesModule`, `createLocalStorageUserQueriesModule`, `createDataverseUserQueriesModule`, `createTalxisUserQueriesModule`. Map: none exported; `Map.Leaflet.Root` and `Map.GoogleMaps.Root` load their library module. TaskGrid: `createTaskEditingModule`, `createTaskDraggingModule`, `createDependenciesModule`, `createTemplatesModule`, `createProjectModule`, `createCustomColumnsModule`, `createLookupManyModule`, `createTaskChecklistModule` (+ `Memory`/`Dataverse`/`Talxis` store variants). Gantt: `createLibraryModule`, `createProLibraryModule`, `createTaskDrawingModule`, `createTaskSelectionModule`, `createTaskTooltipModule`, `createBarDraggingModule`, `createLinksModule`, `createMarkersModule`, `createNonWorkingDaysModule`.

### The module interface

```ts
interface IRuntimeModule<TMap extends object, TName extends keyof TMap, THost> {
    name: TName                         //unique in the runtime; the instance is provided under it
    priority?: number                   //default 0, ascending; equal priorities load in parallel
    onLoad(host: THost, parameters: { signal: AbortSignal }): TMap[TName] | Promise<TMap[TName]>
    onDestroy?(instance: TMap[TName]): void   //as the mount goes, last loaded first
}
//per control: IGridModule<TName> = IRuntimeModule<IGridModuleMap, TName, IGrid> (+ agGridModules?: Module[])
```

Rules:
- Declare the name and instance type by **augmenting the control's module map** in a `.ts` file of your app, so `get(name)` and `useGridModule(name)` are typed. A module that returns nothing declares `void`.
- `onLoad` runs on every mount; hooks and listeners it adds belong to that mount's runtime and go with it. Release what outlives the runtime (provider listeners, timers) in `onDestroy`, or in the cleanup returned from an `observe` effect.
- Another module may load in the same priority group: reach it with `host.modules.observe(name, instance => …)`, not `get`.
- Deferred services (`gridApi`, `gridRoot`) do not exist yet during `onLoad`: use `host.services.observe('gridApi', api => …)`.
- `signal` aborts when the mount goes or a sibling module fails; pass it to `fetch`.
- A throwing `onLoad` fails the mount (error with **Try again**).
- Prefer a module over `onSetup` when the behaviour is reusable or has its own instance/UI; use `onSetup` for one-off app wiring.

Worked example — a grid module with an instance, a surface and events:
```tsx
// types.ts
import type { IEventSubscriber } from '@talxis/base-controls'

export interface IUnsavedChangesEvents { onCountChanged: (count: number) => void }
export interface IUnsavedChanges {
    getCount(): number
    readonly events: IEventSubscriber<IUnsavedChangesEvents>
}

declare module '@talxis/base-controls' {
    interface IGridModuleMap {
        unsavedChanges: IUnsavedChanges
    }
}
```
```tsx
// unsavedChanges.tsx
import { IGridModule, useEventEmitter, useGridModule, useRerender } from '@talxis/base-controls'
import { EventEmitter } from '@talxis/base-controls/data'
import { MessageBar } from '@fluentui/react'
import { IUnsavedChanges, IUnsavedChangesEvents } from './types'

const UnsavedChangesBar = () => {
    const unsavedChanges = useGridModule('unsavedChanges')
    const { rerender } = useRerender()
    useEventEmitter<IUnsavedChangesEvents>(unsavedChanges.events, 'onCountChanged', rerender)
    const count = unsavedChanges.getCount()
    return count === 0 ? null : <MessageBar>{count} deals have unsaved changes.</MessageBar>
}

export const createUnsavedChangesModule = (): IGridModule<'unsavedChanges'> => ({
    name: 'unsavedChanges',
    onLoad: grid => {
        const provider = grid.provider
        const events = new EventEmitter<IUnsavedChangesEvents>()
        const getCount = () => provider.getDirtyRecordIds().length
        const notify = () => events.dispatchEvent('onCountChanged', getCount())
        //the provider outlives the grid: listen while AG Grid is there
        grid.services.observe('gridApi', () => {
            const removers = [
                provider.addEventListener('onRecordColumnValueChanged', notify),
                provider.addEventListener('onAfterRecordSaved', notify),
            ]
            return () => removers.forEach(remove => remove())
        })
        //a surface: drawn inside the grid, after the rows
        grid.hooks.surfaces.add(surfaces => {
            surfaces.push({ key: 'unsavedChanges', onRender: () => <UnsavedChangesBar /> })
        })
        const instance: IUnsavedChanges = { getCount, events }
        return instance
    },
})

//<Grid.ClientSide modules={[createEditingModule(), createUnsavedChangesModule()]} />
```

DatasetControl module (instance read from anywhere inside the control):
```tsx
declare module '@talxis/base-controls' {
    interface IDatasetControlModuleMap { audit: { log(line: string): void } }
}
const auditModule: IDatasetControlModule<'audit'> = {
    name: 'audit',
    onLoad: control => ({ log: line => console.log(control.getViewId(), line) }),
}
const AuditButton = () => {
    const audit = useDatasetControlModule('audit')
    return <DefaultButton text='Log' onClick={() => audit.log('clicked')} />
}
<DatasetControl.Root modules={[auditModule]} onLoad={loadDeals}>…</DatasetControl.Root>
```

## 5. Services

A service is something that reaches a runtime after it is built, or that a module provides, by key on its `services` registry (`IServiceRegistry<TMap>`). What a runtime builds or is given is a typed getter on it instead: `grid.columns`, `grid.provider`, `control.store`, `map.viewport`, `gantt.zooming`.

| Member | Signature | Notes |
|---|---|---|
| `get(key)` | `TMap[K]` | Throws when absent ("use find() … or observe()"). |
| `find(key)` | `TMap[K] \| undefined` | |
| `has(key)` | `boolean` | |
| `observe(key, effect)` | `(service) => void \| (() => void)` → stop | Runs now if present and for every later provide; the effect's cleanup runs when that service goes. |
| `provide(key, service, { onDestroy }?)` | `() => void` | Replaces (ends) the one there; `onDestroy(service)` releases it when it goes; returns the remover of this one only. Leave `onDestroy` out for a borrowed value. |

| Runtime | Registry | Typical keys | React accessor |
|---|---|---|---|
| `IGrid` | `grid.services` (`IGridServiceMap`) | deferred `gridApi`, `gridRoot`; module services | `useGridService('gridApi' \| 'gridRoot')` (`undefined` until it arrives, then re-renders), `useGridServices<TMap>()`; everything else through `useGrid()` |
| TaskGrid's grid | `ITaskGridServiceMap` (adds `taskExpansion`) | | `useTaskGridService('taskExpansion')`, `useTaskGridServices()` |
| `IDatasetControl` | `control.services` | `provider` only: `observe` or `find` it before the first page loads | `useDatasetControl().services` |
| `ITaskRuntime` | `taskRuntime.services` | `provider` (once `onLoad` returned), `taskTree` (while the grid is drawn) | `useTaskRuntime().services` |
| `IMap` | `map.services` | module services | `useMap().services` |
| Gantt | `gantt.services` | `chart` (from just before it is drawn), `grid` (once both are drawn), module services | `useGanttService(key)` |

Worked example — a module providing its own service to components it draws:
```tsx
interface IAuditServiceMap extends IGridServiceMap {
    auditLog: { lines: string[]; dispose(): void }
}

const auditLogModule: IGridModule<'auditLog'> = {   //'auditLog' declared on IGridModuleMap as void
    name: 'auditLog',
    onLoad: grid => {
        const services = grid.services as unknown as IGridServiceRegistry<IAuditServiceMap>
        services.provide('auditLog', { lines: [], dispose: () => { } }, { onDestroy: log => log.dispose() })
    },
}

const AuditLines = () => {
    const services = useGridServices<IAuditServiceMap>()
    const gridApi = useGridService('gridApi')     //undefined until AG Grid is ready
    return <Text>{services.get('auditLog').lines.length} lines{gridApi ? '' : ' (loading)'}</Text>
}
```

A registry of your own: `new ServiceRegistry<TMap>()`; `destroy()` ends every service last-provided first and releases anything provided afterwards at once.

## 6. Parts and child controls

A part is a named piece of a widget whose runtime builds its object up front, so it is there from `onSetup` on, drawn or not: add hooks to it straight away.

| Runtime | Parts |
|---|---|
| Every runtime | `notifications`: messages added while no `NotificationBar` is drawn show once one is |
| `IDatasetControl` | `viewSwitcher`, `ribbon`, `quickFind`, `pagination`, `pageSizeSwitcher`, `editColumns` |

A drawn adapter hands its part what it has through the part's `services`: `parameters` (a function returning its latest props) on `viewSwitcher` (`enableSetDefault`), `pageSizeSwitcher` (`pageSizes`) and `ribbon` (`enableRefresh`, `enableSave`, `enableDiscard`), and the drawn `IRibbon` as the ribbon's `ribbon`. A control draws each part's adapter once.

A child control is a widget's runtime drawn inside a DatasetControl, by key on `control.controls` (`IDatasetControlControlMap`, the same `get/find/has/observe/provide` as services): `grid` while a Grid is in the body, `gantt` while a TaskGantt is. It is there only while drawn, and a remount brings a new one. Reach it through its own `onSetup`; `control.controls.observe(key, …)` is for code that cannot pass it props, such as a module.

Worked example — a module following every grid its DatasetControl draws:
```tsx
declare module '@talxis/base-controls' {
    interface IDatasetControlModuleMap { rowLog: void }
}

const rowLogModule: IDatasetControlModule<'rowLog'> = {
    name: 'rowLog',
    //the effect's return, the remover, runs when that grid goes
    onLoad: control => { control.controls.observe('grid', grid => grid.events.addEventListener('onDataLoaded', () => console.log('rows in'))) },
}
```

To make a runtime of your own a child control, add its key to `IDatasetControlControlMap` with `declare module` and provide it from its mount component: `useProvideService(useDatasetControl().controls, 'board', runtime)`.

## 7. Events

Every runtime object exposes `readonly events: IEventSubscriber<I<Owner>Events>`; the emitter (`EventEmitter` from `@talxis/base-controls/data`) stays private.

| Kind | Name | Example |
|---|---|---|
| A fact | `on<Subject><Participle>` | `onDataLoaded`, `onDestroyed`, `onTasksCreated` |
| A state change | `on<Subject>Changed` | `onStatusChanged`, `onCommandsChanged`, `onLoadingChanged` |
| An ask | `on<Verb>Requested` | `onRemountRequested` |
| A failure | `on<Verb>Failed` | `onExecuteFailed` |
| A pair | `onBefore<Verb>` / `onAfter<Verb>` | `onBeforeExecute` / `onAfterExecute` |

- `addEventListener(event, cb)` returns its remover; `removeEventListener` needs the same function.
- One event name has one signature everywhere. Listeners' return values are ignored.
- Mount events of any control are on `runtime.lifecycle.events`; failures of `execute` on `runtime.executor.events`.
- In React use `useEventEmitter(emitter, event | event[], callback)` + `useRerender()`; it subscribes in the commit so early events are not missed.
- `IDataProvider` events (`onNewDataLoaded`, `onRecordsSelected`, `onRecordColumnValueChanged`, …) are the external `@talxis/client-libraries` API, imported from `@talxis/base-controls/data`; `useDataProviderEvents([...])` re-renders on them inside a DatasetControl.

Worked example — events on a runtime of your own:
```tsx
interface ICounterEvents { onCountChanged: (count: number) => void }

class CounterRuntime extends Runtime {
    private _events = new EventEmitter<ICounterEvents>()
    public readonly events: IEventSubscriber<ICounterEvents> = this._events
    private _count = 0

    public getCount(): number { return this._count }
    public increment(): void {
        this._count++
        this._events.dispatchEvent('onCountChanged', this._count)
    }
    protected async onInit(): Promise<void> { }
    protected onDestroy(): void { this._events.clearEventListeners() }
}

const Count = () => {
    const runtime = useRuntime<CounterRuntime>()
    const { rerender } = useRerender()
    useEventEmitter<ICounterEvents>(runtime.events, 'onCountChanged', rerender)
    return <DefaultButton text={`Clicked ${runtime.getCount()}`} onClick={() => runtime.increment()} />
}
```

## 8. A runtime of your own

When a component must load before it can draw and should behave like the library's controls (placeholder, error with **Try again**, overlay while working, error dialog for failed actions, parts, modules), extend `Runtime` and render it in a `RuntimeHost`. Full API: `runtime.md`.

```tsx
class ForecastRuntime extends Runtime {
    private _visitors = 0
    constructor(private _storeId: string) { super() }
    public getVisitors(): number { return this._visitors }
    //a throw shows the error with Try again
    protected async onInit(): Promise<void> { this._visitors = await fetchForecast(this._storeId) }
    protected onDestroy(): void { }
}

const Forecast = () => <Text>About {useRuntime<ForecastRuntime>().getVisitors()} visitors a day</Text>

export const FootfallForecast = (props: { storeId: string }) => <RuntimeHost.Root createRuntime={() => new ForecastRuntime(props.storeId)}>
    <Forecast />
</RuntimeHost.Root>
```

To make it a full widget like `Ribbon`: take `onSetup`/`onReady`/`components` props and pass them to `RuntimeHost`; put state and logic in the runtime class (no rendering), the drawing in an *adapter* component that reads the runtime and renders a props-only *UI* component with its own `components` slots and `styles.ts`; expose hooks as `IHookPoint`s, events as `IEventSubscriber`, modules through `getModules()`.

## Lifecycle verbs (what a method name tells you)

| Verb | Means |
|---|---|
| `init()` | Only `RuntimeLifecycle` and the PCF contract |
| `configure(…)` | Sets something up before it loads |
| `load()` / `reload()` | Gets from the source (runs `onLoad`, or fetches) |
| `refresh…()` | Re-applies hooks to what is loaded (`grid.refreshAgGridOptions()`); `IDataProvider.refresh()` refetches |
| `render()` | Redraws (`cells.render()`) |
| `remount()` | Drops the runtime and builds a new one |
| `mount(container)` / `attach(x)` | Attach to a DOM element / connect and return the detach |
| `destroy()` | Tears down |

`register` is never used: adding returns a remover. Factory/constructor inputs are `I<Thing>Parameters`.

## Pitfalls

- **Hooks added late do nothing visible** until the owner re-applies them: add in `onSetup`/module `onLoad`, or call `reload()` / `refreshAgGridOptions()` / `cells.render()` after adding.
- **Returning a new value from a hook is ignored.** Mutate the argument.
- **A slot that calls `useState`** breaks the rules of hooks (it is a plain function call). Return a component instead: `props => <Mine {...props} />`.
- **Dropping slot props** loses class names, refs and handlers that make the part work; spread them or pass each one on.
- **Untyped `modules.get('x')`**: augment the module map with `declare module '@talxis/base-controls' { interface IGridModuleMap { x: IX } }` in a file that is part of the compilation (add `export {}` if it has no other import/export).
- **Reading another module with `get` in `onLoad`** fails when it loads in the same priority group; use `modules.observe`, or give yours a higher `priority`.
- **`get('gridApi')` in `onLoad`/`onSetup` throws**: it is deferred; use `services.observe('gridApi', …)`.
- **`control.controls.get('grid')` throws while no grid is drawn**: reach the grid through its own `onSetup`, or `find`/`observe` it.
- **Listeners on objects that outlive the runtime** (the data provider, `window`) leak across remounts unless removed: return the removers from an `observe` effect or remove them in `onDestroy`.
- **Refs to a runtime go stale** after remount/Try again, and "read at mount" props such as `modules` are not re-read; re-capture refs in `onSetup`, remount to change such props.
