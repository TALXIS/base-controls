# Change what a control looks like or does

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers how every control is extended: labels, props, slots, hooks, modules, services and events.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

Read this before you replace or wrap any part of a control. All controls share this one model; the lists of slots, hooks and modules of a control are in its own file (`talxis-frontend-grid-customize.md`, `talxis-frontend-dataset-control.md`, `talxis-frontend-gantt.md`, …). For a control that does not exist yet, read `talxis-frontend-own-control.md`.

## Every way at once

A list of orders where one text is reworded (label), rows are striped (prop), the page buttons are fewer (slot), a rule is checked and a command added (hooks), and a bar counts the unsaved orders (module):

```tsx
import ReactDOM from 'react-dom'
import { MessageBar } from '@fluentui/react'
import {
    App, createEditingModule, DatasetControl, Grid, useDataProviderEvents,
    type IDatasetControl, type IGrid, type IGridModule,
} from '@talxis/frontend'
import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'

declare module '@talxis/frontend' {
    interface IGridModuleMap { unsavedOrders: void }
}

const UnsavedOrders = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded', 'onRecordColumnValueChanged', 'onAfterRecordSaved'])
    const count = provider.getDirtyRecordIds().length
    return count === 0 ? null : <MessageBar>Unsaved orders: {count}</MessageBar>
}

const createUnsavedOrdersModule = (): IGridModule<'unsavedOrders'> => ({
    name: 'unsavedOrders',
    onLoad: grid => {
        grid.hooks.surfaces.add(surfaces => { surfaces.push({ key: 'unsavedOrders', onRender: () => <UnsavedOrders /> }) })
    },
})

const loadOrders = async () => ({
    provider: new MemoryDataProvider({
        dataSource: [
            { orderid: 'o1', customer: 'Contoso', amount: 4200, discount: 5 },
            { orderid: 'o2', customer: 'Fabrikam', amount: 860, discount: 0 },
        ],
        metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'customer', LogicalName: 'order' },
        columns: [
            { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText },
            { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency },
            { name: 'discount', displayName: 'Discount (%)', dataType: DataTypes.WholeNone },
        ],
    }),
})

const onGridSetup = (grid: IGrid) => {
    grid.validation.hooks.result.add((result, { record, columnName }) => {
        if (columnName === 'discount' && Number(record.getValue('discount')) > 10) {
            result.error = true
            result.errorMessage = 'A discount over 10 % needs an approval.'
        }
    })
}

const onControlSetup = (control: IDatasetControl) => {
    control.ribbon.hooks.commands.add(commands => {
        commands.push({ id: 'print', label: 'Print', icon: { name: 'Print' }, onExecute: () => window.print() })
    })
}

const LABELS = { 'grid.noRecordsFound': 'No orders yet.' }
//outside the component: read once, when the grid is drawn
const GRID_MODULES = [createEditingModule(), createUnsavedOrdersModule()]

const Orders = () => <DatasetControl.Root onLoad={loadOrders} onSetup={onControlSetup} height='400px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End><DatasetControl.Ribbon enableSave enableDiscard /></DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableZebra onSetup={onGridSetup} modules={GRID_MODULES} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination components={{
                onRenderButton: props => props.target === 'first' || props.target === 'last' ? null : <DatasetControl.Ui.Pagination.Button {...props} />,
            }} />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>

ReactDOM.render(<App labels={{ labels: LABELS }}><Orders /></App>, document.getElementById('root'))
```

## Choose the way

Take the first row that can do it: each one below keeps less of what the control does for you.

| To change | Use | Where you reach it | There from |
|---|---|---|---|
| A built-in text, or its language | **Labels**: `<App labels={{ labels }}>`, or a `LabelsProvider` around one control (`talxis-frontend-localization.md`) | every control below | the first draw |
| A switch the control has: size, stripes, height | A **prop** | the control | the first draw; many are read once, at mount |
| How one piece looks | A **slot**: `components={{ onRender…: props => … }}` | the control, or the part that draws the piece | every draw |
| What a control decides: which columns and commands exist, whether a row is locked, a value valid, how a record opens | A **hook**: `x.hooks.name.add(hook)` | `onSetup(runtime)` or a module's `onLoad(host)` | `onSetup` |
| A built-in feature: sorting, editing, users' views, a map library | A **module**: `modules={[create…Module()]}` | the control | before the control loads |
| A feature of your own with state, events or drawing, used in several places | A **module** of your own | the same | the same |
| Something from outside: search, switch the view, reload | The **runtime** you kept from `onSetup`: `control.quickFind`, `control.loadView(id)`, `control.reload()` | your page | `onSetup`; `control.provider` from `onReady` |
| React to what happened | An **event**: `x.events.addEventListener('on…', listener)` | the runtime or its provider | `onSetup` |
| What shows the records | A component or a runtime **of your own** (`talxis-frontend-own-control.md`) | `DatasetControl.Body` | the provider has loaded |

`onSetup` runs once for every mount, before the control loads. **Try again**, `reload()` and `loadView()` mount the control anew and call it with a new runtime. So add hooks and listeners there, and keep the reference from there, never in an effect that runs once.

Changing a prop that is read at mount, `modules` above all, does nothing until the control mounts again: give it another `key`.

## Slots

A slot is a function in `components` that gets everything needed to draw one piece. In a part with parts, its slots sit under a key: `components={{ callout: { columnList: { onRenderColumn: … } } }}`.

| To | Write |
|---|---|
| Change the default a little | `props => <DatasetControl.Ui.Pagination.Button {...props} title='Older orders' />` |
| Wrap it | `props => <div className={BOX_CLASS}><DatasetControl.Ui.Pagination.Button {...props} /></div>` |
| Leave it out | `() => null` |
| Replace it | `props => <MyButton onClick={props.onMove} disabled={props.disabled} />` |
| Use React hooks in it | A component: `props => <MyPiece {...props} />`. The slot itself is a plain call, where `useState` breaks |

- **The default of a slot is public.** The slot `onRenderX` of the part `P` draws `Widget.Ui.P.X`; the slot `onRender` draws the piece named in its description, such as `Ribbon.Ui.CommandBar.Commands`. A box has no component: write `props => <div {...props} className={css(props.className, MY_CLASS)} />`.
- **`Widget.P` or `Widget.Ui.P`.** `DatasetControl.Pagination` reads the control around it; `DatasetControl.Ui.Pagination` only draws its props, so you can use the look with state of your own.
- **Pass on every prop you were handed.** A dropped `className`, ref or handler is a broken part. A full replacement also loses the theme, the texts, the keyboard and the accessible name.
- Types come by themselves inside a `components` prop. To name one: `React.ComponentProps<typeof DatasetControl.Ui.Pagination.Button>`.
- A slot does not decide what exists. To add or remove a command, a column or a menu item use a hook.

## Hooks

- A hook **changes what it is handed and returns nothing**: push to the array, set the field. A returned value is ignored.
- `add(hook, priority = 0)` returns its remover. A higher priority runs later. The built-in hooks run below `0`, so yours sees their result and has the last word.
- A hook runs when its owner works out the result again. Added after that it shows nothing yet: add it in `onSetup`, or ask the owner to start over, such as `control.ribbon.reload()`.

## Modules

A module is an object with a `name` and an `onLoad`. What `onLoad` returns is the module's instance, which others reach by the name. This one adds a log that a component inside the control writes to:

```tsx
interface IAuditLog {
    write(line: string): void
    getLines(): string[]
}

declare module '@talxis/frontend' {
    interface IDatasetControlModuleMap { audit: IAuditLog }
}

const createAuditModule = (parameters: { onWrite: (line: string) => void }): IDatasetControlModule<'audit'> => ({
    name: 'audit',
    onLoad: control => {
        const lines: string[] = []
        const write = (line: string) => {
            lines.push(line)
            parameters.onWrite(line)
        }
        control.controls.observe('grid', grid => grid.events.addEventListener('onDataLoaded', () => write('Rows loaded')))
        return { write, getLines: () => lines }
    },
})

const ApproveButton = () => {
    const audit = useDatasetControlModule('audit')
    return <DefaultButton text='Approve' onClick={() => audit.write('Approved')} />
}
```

| Control | `modules` takes | Name and instance go in | Read it with |
|---|---|---|---|
| `Grid.ClientSide`, `Grid.ServerSide`, `TaskGrid.Root` | `IGridModule` | `IGridModuleMap` | `grid.modules`, `useGridModule(name)` |
| `DatasetControl.Root`, `TaskGrid.DatasetControl` | `IDatasetControlModule` | `IDatasetControlModuleMap` | `control.modules`, `useDatasetControlModule(name)` |
| `TaskGantt.Root` | `IGanttModule` | `IGanttModuleMap` | `gantt.modules`, `useGanttModule(name)` |
| `Map.Leaflet.Root`, `Map.GoogleMaps.Root` | `IMapModule` | `IMapModuleMap` | `map.modules`, `useMapModule(name)` |

- Declare the name with `declare module '@talxis/frontend'` in a file that has an `import` or `export`. Without it `name` does not compile. A module with no instance declares `void`.
- Build the module once, outside the component or in `useMemo`. `onLoad` runs again on every mount.
- `onLoad(host, { signal })` runs before the control loads. A module of the `DatasetControl` has no `control.provider` yet, one of the grid has `grid.provider` but no `gridApi`: `observe` what comes later (below). It may be `async`; `signal` aborts when the control goes. A throw shows the error with **Try again** in place of the control.
- Modules load by `priority` (default `0`, higher is later); those with the same one load side by side. Reach another module with `host.modules.observe('editing', editing => …)`, not with `get` in `onLoad`.
- `onDestroy(instance)` releases what outlives the control: timers, listeners on `window` or on a provider you keep yourself.
- The same name twice fails the control. `useGridModule` and its siblings throw when the module is not in the list.

## Services and child controls: what arrives later

Some things exist only while they are drawn: AG Grid's own API (`grid.services`, key `gridApi`), the Gantt's chart (`gantt.services`, key `chart`), the grid or Gantt inside a `DatasetControl` (`control.controls`, keys `grid` and `gantt`). They share one interface, and so does `modules`:

| Member | Does |
|---|---|
| `observe(key, effect)` | Runs `effect(service)` when it is there, at once or later, and again for the next one. What the effect returns runs when that one goes, so return the remover of what you added |
| `find(key)` | It, or `undefined` |
| `get(key)` | It; throws while it is not there |
| `provide(key, service, { onDestroy }?)` | Puts yours there; returns its remover (`services` and `controls` only) |

In a component use `useGridService('gridApi')`, `undefined` until it is there. Reach a grid through its own `onSetup` when you write its JSX; `control.controls.observe('grid', …)` is for a module of the `DatasetControl`.

Everything else is a plain field of the runtime: `grid.provider`, `grid.columns`, `grid.cells`, `control.viewSwitcher`, `control.pagination`, `control.notifications`.

## Events

```tsx
const LoadedAt = () => {
    const grid = useGrid()
    const { formatting } = usePcfContext()
    const [loadedAt, setLoadedAt] = React.useState<Date>()
    useEventEmitter<IGridEvents>(grid.events, 'onDataLoaded', () => setLoadedAt(new Date()))
    return loadedAt ? <span>{formatting.formatDateShort(loadedAt, true)}</span> : null
}
```

- Outside React `addEventListener` returns its remover. Call it for a listener on something that outlives the control, such as a provider you built outside `onLoad`.
- In a component use `useEventEmitter(emitter, event, callback)`; several events go in an array kept outside the component. For the provider's events use `useDataProviderEvents([...])`, which draws again on each.
- Every runtime has the same events for its life: `x.lifecycle.events` (`onStatusChanged`, `onDestroyed`) and `x.executor.events` (`onExecuteFailed`).

## Run an action of your own like the control does

`control.execute` covers the control with a spinner and shows a failure in a dialog; every runtime has it. Pass `rethrow: false` in a click handler, or the error is thrown again.

```tsx
const approve = async (control: IDatasetControl, orderIds: string[]) => {
    await control.execute(async () => {
        await fetch('/api/orders/approve', { method: 'POST', body: JSON.stringify(orderIds) })
        await control.provider.refresh()
    }, { loading: { message: 'Approving...' }, error: { title: 'The orders were not approved.', rethrow: false } })
}
```
