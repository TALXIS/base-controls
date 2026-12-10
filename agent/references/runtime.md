# Runtime

A *runtime* is one object per mount of a control: it loads what the control needs (`onInit`), reports its status (`initializing` → `rendering` → `ready`, or `failed`, then `destroyed`), runs actions under a spinner with error reporting (`execute`), and holds the *parts* and *modules* of that mount. `RuntimeHost` creates the runtime, drives its lifecycle, draws a placeholder while it loads, an error with **Try again** when it fails, a loading overlay while it works, and makes a new runtime on `remount()`. Every runtime-based control (DatasetControl, Grid and the grids built on it such as TaskGrid and Checklist, TaskGantt, Map, Ribbon, FormV2) is built this way; build your own control on it when it has to load before it can draw.

## Imports

```tsx
import {
    Runtime, RuntimeHost, useRuntime, useProvidePart,
    IRuntime, IRuntimePartMap, IRuntimeModule, IRuntimeEvents, RuntimeStatus, INotificationMessage, IRuntimeNotifications,
    IRuntimeHostComponents, IRuntimeMountErrorRenderProps, IRuntimeExecuteFailure, IHostedRuntime,
    LoadingBoundary, LoadingOverlay, ErrorMessageBar, ErrorState, NotificationMessageBar, ErrorBoundary, useErrorBoundary,
    useEventEmitter, useRerender, useControlStateStore, IStateStore, ErrorHelper,
    App,
} from '@talxis/base-controls'
import { EventEmitter } from '@talxis/base-controls/data'
```

## Minimal usage

```tsx
import ReactDOM from 'react-dom'
import { App, Runtime, RuntimeHost, usePcfContext, useRuntime } from '@talxis/base-controls'
import { DefaultButton, PrimaryButton, Text } from '@fluentui/react'

const fetchTotal = async (): Promise<number> => 34500

class DealSummaryRuntime extends Runtime {
    private _total = 0

    public getTotal(): number {
        return this._total
    }

    public async send(): Promise<void> {
        //covers the control with a spinner; a throw opens the error dialog
        await this.execute(() => fetchTotal(), { loading: { message: 'Sending...' }, error: { title: 'Could not send.', rethrow: false } })
    }

    //a throw here shows the error with Try again
    protected async onInit(): Promise<void> {
        this._total = await fetchTotal()
    }

    protected onDestroy(): void { }
}

//drawn only once the runtime has loaded
const DealSummary = () => {
    const runtime = useRuntime<DealSummaryRuntime>()
    const { formatting } = usePcfContext()
    return <>
        <Text variant='xLarge'>{formatting.formatCurrency(runtime.getTotal(), 2)}</Text>
        <PrimaryButton text='Send' onClick={() => runtime.send()} />
        <DefaultButton text='Reload' onClick={() => runtime.lifecycle.remount()} />
    </>
}

const DealSummaryCard = () => <RuntimeHost.Root createRuntime={() => new DealSummaryRuntime()}>
    <DealSummary />
</RuntimeHost.Root>

ReactDOM.render(<App><DealSummaryCard /></App>, document.getElementById('root'))
```

## API

### `RuntimeHost<TRuntime extends IHostedRuntime>` props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `createRuntime` | `() => TRuntime` | required | Called once per mount (read at mount; a new function does not recreate the runtime). |
| `onSetup` | `(runtime: TRuntime) => void` | – | Each new runtime, before its init (in a layout effect). Subscribe to events and add hooks here. |
| `onReady` | `(runtime: TRuntime) => void` | – | Once per mount, when status turns `ready`. Not called on failure. |
| `children` | `ReactNode` | – | Rendered from status `rendering` on; read the runtime with `useRuntime()`. |
| `className` | `string` | – | On the host's box (`position: relative`, what the overlay covers). |
| `components` | `Partial<IRuntimeHostComponents>` | defaults | See *Extension points*. |

`IHostedRuntime` = `IRuntime` + `lifecycle: RuntimeLifecycle` + optional `getStateStore?(): IStateStore` (the store controls inside the host keep state in; without it they use the store around the host).

`RuntimeHost` is a namespace. Adapters, which read the nearest runtime: `RuntimeHost.LoadingOverlay`, `RuntimeHost.ExecuteError`, `RuntimeHost.NotificationBar`. Plain UI: `RuntimeHost.Ui.Container`, `RuntimeHost.Ui.ErrorDialog`, `RuntimeHost.Ui.MountError`.

### `Runtime<TPartMap extends IRuntimePartMap = IRuntimePartMap, TModuleMap extends object = {}, THost = IRuntime>` (abstract class)

| Member | Type | Notes |
|---|---|---|
| constructor | `super()` | Call first; no parameters. |
| `onInit()` | `protected abstract (): Promise<void>` | Load here; throw to fail the mount. Runs after modules loaded; skipped if destroyed meanwhile. |
| `onDestroy()` | `protected abstract (): void` | Release what you hold. Runs after `onDestroyed` fired and modules were destroyed; parts are ended after it. |
| `getModules()` | `protected (): IRuntimeModule<TModuleMap, keyof TModuleMap, THost>[]` | Default `[]`. Called on every mount, before `onInit`. Usually returns modules taken from props. |
| `lifecycle` | `RuntimeLifecycle` | See below. |
| `loading` | `IRuntimeLoading` | See below. |
| `executor` / `execute` | `IRuntimeExecutor` / `execute(operation, parameters?)` | See below. |
| `parts` | `IRuntimeParts<TPartMap>` | `get/find/has/observe/provide` of parts drawn inside. |
| `notifications` | `IRuntimeNotifications` | `parts.get('notifications')`: throws while no `RuntimeHost.NotificationBar` is drawn. |
| `modules` | `IServiceLocator<TModuleMap>` | What each module's `onLoad` returned, by name: `get/find/has/observe`. |

### `IRuntimeLifecycle` (`runtime.lifecycle`)

| Member | Signature | Notes |
|---|---|---|
| `getStatus()` | `(): RuntimeStatus` | `'initializing' \| 'rendering' \| 'ready' \| 'failed' \| 'destroyed'` |
| `getError()` | `(): unknown` | What init (or a `waitUntil` promise) threw, while `failed`. |
| `isDestroyed()` | `(): boolean` | |
| `remount()` | `(): void` | Fires `onRemountRequested`; the host destroys this runtime and creates a new one. |
| `waitUntil(promise)` | `(promise: Promise<unknown>): void` | Holds status back from `ready` until it settles; rejection → `failed`. Only effective before `ready` (in `onInit`, or while children render). |
| `events` | `IEventSubscriber<IRuntimeEvents>` | `addEventListener` returns its remover. |

`IRuntimeEvents`: `onStatusChanged(status: RuntimeStatus)`, `onRemountRequested()`, `onDestroyed()`. Status flow: `initializing` (placeholder drawn, modules load, `onInit` runs) → `rendering` (children drawn, covered by the loading overlay while parts finish) → `ready` (`onReady`). A throw in modules/`onInit`/`waitUntil` → `failed`.

### `IRuntimeLoading` (`runtime.loading`)

| Member | Signature | Notes |
|---|---|---|
| `show(message?)` | `(message?: string) => () => void` | Shows the overlay; returns this caller's hide. Overlay stays until every caller hid. |
| `isLoading()` | `(): boolean` | |
| `getMessage()` | `(): string \| undefined` | Latest caller's message. |
| `events` | `onLoadingChanged(isLoading: boolean, message?: string)` | |

### `execute` (`runtime.execute` / `runtime.executor.execute`)

`execute<T>(operation: () => T | Promise<T>, parameters?: IRuntimeExecuteParameters): Promise<T>`; with `error: { rethrow: false }` it returns `Promise<T | undefined>`.

| Parameter | Type | Default | Notes |
|---|---|---|---|
| `loading.show` | `boolean` | `true` | `false` runs without the overlay. |
| `loading.message` | `string` | – | Drawn under the spinner. |
| `error.title` | `string` | label `runtimeExecuteError.title` ("The action could not be completed.") | Details come from what was thrown. |
| `error.rethrow` | `boolean` | `true` | `false` resolves `undefined` instead of throwing. |

Outside Power Apps the default error dialog is the browser's `window.alert`.

`executor.events`: `onExecuteFailed(error: unknown, title?: string)` — once per thrown error object, even across nested `execute` calls (innermost title wins). Default UI: the PCF error dialog, one failure at a time, oldest first.

### Parts (`runtime.parts`: `IRuntimeParts<TMap>`)

| Member | Signature | Notes |
|---|---|---|
| `get(key)` | `TMap[K]` | Throws while not drawn. |
| `find(key)` | `TMap[K] \| undefined` | |
| `has(key)` | `boolean` | |
| `observe(key, effect)` | `(key, (part) => void \| (() => void)) => () => void` | Runs now if drawn and for every later one; the effect's return runs when that part goes. Returns stop. |
| `provide(key, part, { onDestroy }?)` | `() => void` | Ends the part already there; returns the remover of this one only. |

`useProvidePart(name, create, parameters?)` — provides on the nearest host's runtime under a key of `IRuntimePartMap` (e.g. `'notifications'`). `useProvidePart(runtime, name, create, parameters?)` — on a given runtime under its part map key. Creates once, provides during render (so it is readable before effects) and removes on unmount. `parameters.afterCommit: true` provides in a layout effect instead, so observers may set React state. Returns the part.

### Modules (`IRuntimeModule<TMap, TName extends keyof TMap, THost>`)

| Member | Type | Notes |
|---|---|---|
| `name` | `TName` | Unique per runtime; a duplicate throws `Module "x" is listed twice.` |
| `priority` | `number` | Default `0`. Ascending; same priority loads in parallel. |
| `onLoad(host, { signal })` | `TMap[TName] \| Promise<…>` | Return value is provided under `name` on `runtime.modules`. `signal` aborts when the mount goes or another module fails. |
| `onDestroy?(instance)` | `void` | As the mount goes, last-loaded first. |

A failing module fails the mount (status `failed`); modules already loaded are destroyed.

### Notifications

`<RuntimeHost.NotificationBar components? />` provides the `notifications` part on the nearest runtime and draws its messages (`NotificationMessageBar`). Each bar owns its messages: a bar drawn anew starts empty.

`IRuntimeNotifications`: `add(message) => remove`, `remove(id)`, `getMessages()` (in order added), `events.onNotificationsChanged()`.

| `INotificationMessage` key | Type | Notes |
|---|---|---|
| `text` | `string` | Rendered as HTML (`dangerouslySetInnerHTML`): escape untrusted text. |
| `level` | `'ERROR' \| 'WARNING' \| 'INFO' \| 'SUCCESS'` | Group colour: any ERROR → error, else any WARNING → warning, else all SUCCESS → success, else info. |
| `id` | `string?` | `add` with an existing `id` replaces that message in place; `remove(id)` finds it. |
| `onDismiss` | `() => void` | Shows a close button that calls it; remove the message there. |

Two or more messages fold under one summary bar (label `notificationMessageBar.groupedNotificationsSummary`, `{{ count }}`) that unfolds into a callout list.

### React accessors

| Name | Signature | Notes |
|---|---|---|
| `useRuntime<T extends IRuntime>()` | `(): T` | Nearest `RuntimeHost`'s runtime; re-renders on status change; throws outside a host. Works in host slots (placeholder, mountError) too. |
| `useProvidePart` | see *Parts* | |
| `useEventEmitter(emitter, event \| event[], callback)` | `void` | Subscribes in a layout effect; latest callback. |
| `useRerender()` | `{ rerender, revision }` | Pair with `useEventEmitter` to redraw on an event. |
| `useControlStateStore(stateKey)` | `IStateStore` | Scoped store that outlives runtimes; no key → throwaway store. |

### Building blocks the host draws (usable alone, props only)

| Component | Key props |
|---|---|
| `LoadingBoundary` | `isLoading`, `children`, `components: { onRender, onRenderSpinner, onRenderText }`; also `LoadingBoundary.Spinner`, `LoadingBoundary.Text` |
| `LoadingOverlay` | `isLoading`, `message?`, `components: { onRender, onRenderSpinner, onRenderText }`; needs a `position: relative` parent; also `LoadingOverlay.Spinner`, `LoadingOverlay.Text` |
| `ErrorState` | `title`, `details?`, `onRetry?`, `onOpenDetails?`, `components: { onRender, onRenderBody, onRenderHeading, onRenderMessage, illustration, actions }`; also `ErrorState.Illustration` (`.Icon`), `ErrorState.Heading`, `ErrorState.Message`, `ErrorState.Actions` (`.Action`) |
| `ErrorMessageBar` | `title`, `details?`, `onRetry?`, `onOpenDetails?(error)`, `components: { onRender, onRenderTitle, onRenderCommands }`; also `ErrorMessageBar.Bar`, `ErrorMessageBar.Title`, `ErrorMessageBar.Commands` |
| `NotificationMessageBar` | `messages?: INotificationMessage[]`, `components` (see below); also `NotificationMessageBar.Group`, `.MessageBar`, `.Message`, `.ToggleButton`, `.List` |
| `ErrorBoundary` | `fallback(error: IBoundaryError)`, `error?`, `onRetry?`; `useErrorBoundary().showError(e)` throws an async error into it |

## Extension points

### `RuntimeHost` `components: Partial<IRuntimeHostComponents>`

| Piece | Slots | Default | Draws |
|---|---|---|---|
| `container` | `onRender(props: HTMLAttributes<HTMLDivElement>)` | `<div {...props} />` | The host's box; spread `props` (className makes it `position: relative`). |
| `placeholder` | `onRender(props: HTMLAttributes)`, `onRenderSpinner()`, `onRenderText({ text })` | `<div {...props} />`, `<LoadingBoundary.Spinner />`, `<LoadingBoundary.Text {...props} />` | While `initializing`. |
| `mountError` | `onRender(props: IRuntimeMountErrorRenderProps)` | `<RuntimeHost.Ui.MountError {...props} />` (an `ErrorState`) | Failed init, or an error the children threw while rendering. |
| `loadingOverlay` | `onRender(props: HTMLAttributes)`, `onRenderSpinner()`, `onRenderText({ className, text })` | `<Overlay {...props} />`, `<LoadingOverlay.Spinner />`, `<LoadingOverlay.Text {...props} />` | While `runtime.loading` is shown (and during `rendering`). |
| `executeError` | `onRender({ failures: IRuntimeExecuteFailure[], onDismiss(failure) })` | `<RuntimeHost.Ui.ErrorDialog {...props} />` (PCF error dialog) | Failures of `execute`, oldest first. |

`IRuntimeMountErrorRenderProps`: `{ title: string; details?: string; onOpenDetails?: () => void; onRetry?: () => void }`. `IRuntimeExecuteFailure`: `{ title: string; error: unknown }`.

### `RuntimeHost.NotificationBar` / `NotificationMessageBar` `components`

| Slot | Render props | Default |
|---|---|---|
| `onRenderMessageBar` | `{ className, variant: 'single' \| 'group' \| 'child', level, children, actions?, onDismiss? }` | `<NotificationMessageBar.MessageBar {...props} />` |
| `onRenderMessage` | `{ html: string }` | `<NotificationMessageBar.Message {...props} />` |
| `onRenderToggleButton` | `{ className, isUnfolded }` | `<NotificationMessageBar.ToggleButton {...props} />` |
| `onRenderGroup` | `{ className, rootRef, children, onToggle }` | `<NotificationMessageBar.Group {...props} />` |
| `onRenderList` | `IUiCalloutRenderProps` `{ className, anchor, children?, onDismiss? }` | `<NotificationMessageBar.List {...props} />` |

### Events

| Emitter | Events |
|---|---|
| `runtime.lifecycle.events` | `onStatusChanged(status)`, `onRemountRequested()`, `onDestroyed()` |
| `runtime.loading.events` | `onLoadingChanged(isLoading, message?)` |
| `runtime.executor.events` | `onExecuteFailed(error, title?)` |
| `runtime.notifications.events` | `onNotificationsChanged()` |

### Labels (override by key with `App`'s `labels`, or `<LabelsProvider labels={{ … }}>` around one control)

`loadingBoundary.loading`, `errorState.heading`, `errorState.details`, `errorState.tryAgain`, `errorMessageBar.details`, `errorMessageBar.tryAgain`, `runtimeExecuteError.title`, `notificationMessageBar.groupedNotificationsSummary`.

## Recipes

Functions such as `saveDeal` or `upload` stand for your own code; `runtime` is your `Runtime` subclass instance.

To run an action under the spinner and swallow its error after the dialog shows:
```tsx
await runtime.execute(() => saveDeal(), { loading: { message: 'Saving...' }, error: { title: 'Could not save.', rethrow: false } })
```

To run quietly in the background (no overlay), still reporting failures:
```tsx
await runtime.execute(() => syncInBackground(), { loading: { show: false }, error: { rethrow: false } })
```

To cover the control for work that does not go through `execute`:
```tsx
const hide = runtime.loading.show('Uploading...')
try { await upload() } finally { hide() }
```

To show a message that a second send replaces and the user can close (inside the host: `<RuntimeHost.NotificationBar />`):
```tsx
runtime.notifications.add({ id: 'sent', text: 'Sent to finance.', level: 'SUCCESS', onDismiss: () => runtime.notifications.remove('sent') })
```

To add a message before the bar exists (e.g. from `onSetup`), and again on every bar drawn:
```tsx
const onSetup = (runtime: DealSummaryRuntime) => runtime.parts.observe('notifications', notifications =>
    notifications.add({ id: 'sync', text: 'Synced nightly.', level: 'INFO' }))
```

To log every mount's status (subscribe in `onSetup`; a remount brings a new runtime):
```tsx
const onSetup = (runtime: DealSummaryRuntime) => {
    runtime.lifecycle.events.addEventListener('onStatusChanged', status => {
        if (status === 'failed') console.error(runtime.lifecycle.getError())
    })
    runtime.executor.events.addEventListener('onExecuteFailed', (error, title) => console.warn(title, error))
}
<RuntimeHost.Root createRuntime={() => new DealSummaryRuntime()} onSetup={onSetup}><DealSummary /></RuntimeHost.Root>
```

To keep what the user picked across remounts:
```tsx
class OwnerRuntime extends Runtime {
    constructor(private _store: IStateStore) { super() }
    public getOwner(): string { return this._store.get<string>('owner') ?? 'Everyone' }
    public setOwner(owner: string): void {
        this._store.set('owner', owner)
        this.lifecycle.remount()
    }
    protected async onInit(): Promise<void> { }
    protected onDestroy(): void { }
}
export const OwnerSummary = () => {
    //outlives every runtime
    const store = useControlStateStore('ownerSummary')
    return <RuntimeHost.Root createRuntime={() => new OwnerRuntime(store)}><OwnerPicker /></RuntimeHost.Root>
}
```

To load modules on your own runtime:
```tsx
interface ISummaryModuleMap { rates: { toEur(value: number): number } }
type ISummaryModule = IRuntimeModule<ISummaryModuleMap, keyof ISummaryModuleMap, IRuntime>

const ratesModule: ISummaryModule = {
    name: 'rates',
    onLoad: async (_host, { signal }) => {
        const { eur } = await (await fetch('/rates', { signal })).json()
        return { toEur: value => value * eur }
    },
}

class ModularRuntime extends Runtime<IRuntimePartMap, ISummaryModuleMap> {
    constructor(private _modules: ISummaryModule[]) { super() }
    public toEur(value: number): number { return this.modules.get('rates').toEur(value) }
    protected getModules(): ISummaryModule[] { return this._modules }
    protected async onInit(): Promise<void> { }
    protected onDestroy(): void { }
}
```

To give your runtime a part that outside code can reach:
```tsx
interface IBoardPartMap extends IRuntimePartMap { selection: { getCount(): number } }
class BoardRuntime extends Runtime<IBoardPartMap> {
    protected async onInit(): Promise<void> { }
    protected onDestroy(): void { }
}
const SelectionCounter = () => {
    const selection = useProvidePart(useRuntime<BoardRuntime>(), 'selection', () => ({ getCount: () => 3 }))
    return <Text>{selection.getCount()}</Text>
}
//elsewhere, e.g. in onSetup
board.parts.observe('selection', selection => console.log(selection.getCount()))
```

To replace everything the host draws (`ProgressIndicator` from `@fluentui/react`):
```tsx
const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

<RuntimeHost.Root createRuntime={() => new DealSummaryRuntime()} components={{
    container: { onRender: props => <div {...props} style={{ padding: 16, border: '1px solid #ddd' }} /> },
    placeholder: { onRenderText: props => <LoadingBoundary.Text {...props} text='Loading deals...' /> },
    mountError: { onRender: props => <ErrorMessageBar.Root title={props.title} details={props.details} onRetry={props.onRetry}
        onOpenDetails={props.onOpenDetails && (() => props.onOpenDetails!())} /> },
    loadingOverlay: { onRenderSpinner: () => <ProgressIndicator /> },
    //inline errors in place of the dialog
    executeError: { onRender: ({ failures, onDismiss }) => <NotificationMessageBar.Root messages={failures.map(failure => ({
        level: 'ERROR', text: escapeHtml(`${failure.title} ${ErrorHelper.getMessageFromError(failure.error)}`), onDismiss: () => onDismiss(failure),
    }))} /> },
}}>
    <DealSummary />
</RuntimeHost.Root>
```

To fail the mount from an async callback in a child component:
```tsx
const Child = () => {
    const { showError } = useErrorBoundary()
    React.useEffect(() => { loadExtra().catch(showError) }, [])
    return null
}
```

**To drive a library control from your page:** keep its runtime from `onSetup` and call it.
```tsx
const [control, setControl] = React.useState<IDatasetControl>()
<DatasetControl.Root onSetup={setControl} onLoad={...}>...</DatasetControl.Root>
<DefaultButton text='Delayed' onClick={() => control?.loadView('delayed')} />
```
- `IDatasetControlProps`: `onSetup?(control)`, `onReady?(control)`. `IGridProps`: `onSetup?(grid)`, `onReady?(grid)`, `onLoad?(grid)` (awaited after the modules load; a throw fails only the grid, the DatasetControl still gets ready).
- `control.loadView(viewId)` and `control.reload()` remount behind the unsaved-changes blocker: the next runtime arrives through `onSetup` again.
- The grid inside: `control.parts.observe('grid', grid => …)`. It is provided while the grid is already `rendering`, so for the grid's `initializing` use the Grid's own `onSetup`. The ribbon: `control.ribbon.hooks`, there from `onSetup` on; the drawn `IRibbon` is `control.ribbon.services.observe('ribbon', …)`.
- `grid.events`: `onDataLoaded()` (also for the first data). `grid.rows.events`: `onRowClicked(record)`, `onHighlightedRowsChanged`.

## Pitfalls

- **No event for the first status.** A runtime starts `initializing` without `onStatusChanged`; in `onSetup` read `runtime.lifecycle.getStatus()` once, then listen.

- **No `App` above it.** `RuntimeHost` reads the PCF context (error dialog) and the theme, and throws without them. Wrap the app once in `App` (without a `context` it makes a sample context outside Power Apps).
- **`runtime.notifications` throws** until a `RuntimeHost.NotificationBar` is drawn in that host. Read it from `onReady` on, from code that runs after render, or use `runtime.parts.observe('notifications', …)`.
- **Stale runtime refs.** `remount()` and **Try again** create a new runtime and call `onSetup` again. Keep refs and subscriptions in `onSetup`, not in a one-time effect.
- **State on the runtime is lost on remount.** Keep it in an `IStateStore` from `useControlStateStore(key)` held outside the host and passed to `createRuntime`.
- **Props are not read again.** `createRuntime` is called once per mount; changing what you pass it does nothing until `runtime.lifecycle.remount()`.
- **`execute` rethrows by default.** In click handlers pass `error: { rethrow: false }` or catch, or the rejection is unhandled (the dialog still shows).
- **`waitUntil` after `ready` does nothing.** Call it in `onInit` or while the children render.
- **A render error is retried with the same runtime.** **Try again** after a failed init remounts (new runtime); after an error thrown while drawing, it only redraws the children.
- **Notification `text` is HTML.** Escape anything you did not write.
- **Nested hosts.** `useRuntime()` returns the *nearest* host's runtime; inside a Grid inside a DatasetControl you get the grid. Use the control's own accessor (`useDatasetControl()`) to reach an outer one. A child host mounting while its parent is `rendering` holds the parent's `ready` until the child is ready, failed or gone; a failing child shows its own error and the parent still gets ready.
- **One bar per runtime.** A second `RuntimeHost.NotificationBar` in the same host replaces the first's `notifications` part.
- **Synchronous `onInit`** is ready before the first paint, so the placeholder never shows; that is intended.
- **Module names are unique per runtime.** Listing the same `name` twice fails the mount.
