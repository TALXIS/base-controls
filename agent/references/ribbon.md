# Ribbon

`Ribbon` is a command bar whose commands come from an async `onLoad`: actions run when clicked (disabled while they run), menus open, and what does not fit moves into an overflow menu. It runs on a runtime (`IRibbon`), so it shows a shimmer until the first load, an error bar with **Try again** when that load fails, and reports failed reloads and commands through the error dialog. Use it for page/record commands; inside a DatasetControl use `DatasetControl.Ribbon` (same props, plus built-in Save/Discard/Refresh and reload on selection). For a bar with no loading behind it, use the plain UI `Ribbon.Ui.CommandBar` or `CommandBar`.

## Imports

```tsx
import {
    Ribbon, IRibbonProps, IRibbon, IRibbonCommand, IRibbonActionCommand, IRibbonMenuCommand, IRibbonCommandIcon,
    IRibbonEvents, IRibbonHooks, RibbonCommandsHook, IRibbonComponents, RibbonRuntime,
    CommandBar, ICommandBarProps, IUiCommand, toCommandBarItem, WrapCompactProvider,
    DatasetControl, IDatasetControl, IDatasetControlRibbon, DATASET_CONTROL_RIBBON_COMMAND_IDS,
    App,
} from '@talxis/base-controls'
```

## Minimal usage

```tsx
import ReactDOM from 'react-dom'
import { App, IRibbonCommand, Ribbon } from '@talxis/base-controls'

const callServer = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const loadCommands = async (): Promise<IRibbonCommand[]> => {
    await callServer(500)
    return [
        { id: 'send', label: 'Send', icon: { name: 'Send' }, onExecute: () => callServer(1000) },
        //a command with commands is a menu
        { id: 'download', label: 'Download', icon: { name: 'Download' }, commands: [
            { id: 'pdf', label: 'As PDF', onExecute: () => callServer(500) },
            { id: 'csv', label: 'As CSV', onExecute: () => callServer(500) },
        ] },
        { id: 'refresh', label: 'Refresh', icon: { name: 'Refresh', only: true }, onExecute: () => { } },
    ]
}

const Toolbar = () => <Ribbon.Root onLoad={loadCommands} />

ReactDOM.render(<App><Toolbar /></App>, document.getElementById('root'))
```

## API

### `Ribbon` props (`IRibbonProps`)

| Prop | Type | Default | Notes |
|---|---|---|---|
| `onLoad` | `(ribbon: IRibbon) => IRibbonCommand[] \| Promise<IRibbonCommand[]>` | – | Called at mount and on every `reload()`. The latest function is used (read through a ref). |
| `align` | `'start' \| 'end'` | `'start'` | Side the commands (and the shimmer) line up against. |
| `disabled` | `boolean` | `false` | Disables every command, menus included. |
| `className` | `string` | – | On the ribbon's box (also holds the shimmer and the error). |
| `onSetup` | `(ribbon: IRibbon) => void` | – | Each mount's ribbon, before its first load. Add hooks, subscribe, keep a ref here. |
| `onReady` | `(ribbon: IRibbon) => void` | – | Once per mount, after the first load is drawn. |
| `components` | `IRibbonComponents` | defaults | See *Extension points*. |

`Ribbon` is a namespace: `Ribbon.Ui.CommandBar` and `Ribbon.Ui.Shimmer` are the plain UI. `Ribbon.Ui.CommandBar.Commands` and `Ribbon.Ui.Shimmer.Bar` are the leaves their slots draw by default.

### Commands (`IRibbonCommand = IRibbonActionCommand | IRibbonMenuCommand`)

| Key | Type | Default | Notes |
|---|---|---|---|
| `id` | `string` | required | Stable across loads; the running state is tracked by `id`. |
| `label` | `string` | required | Button text; also the overflow-menu text and the aria label of an icon-only button. |
| `onExecute` | `() => Promise<void> \| void` | required on an action | The button is disabled until it settles. Not allowed with `commands`. |
| `commands` | `IRibbonCommand[]` | – | Makes it a menu; nested menus allowed. Not allowed with `onExecute`. |
| `tooltip` | `string` | – | Hover text. Icon-only commands fall back to `label`. |
| `icon.name` | `string` | – | Fluent icon name. |
| `icon.url` | `string` | – | Image (any `<img>` src: URL, web resource, data URI) instead of `name`; drawn 16×16. |
| `icon.only` | `boolean` | `false` | Icon alone on the bar; label kept for overflow and screen readers. |
| `disabled` | `boolean` | `false` | |

### `IRibbon` (from `onSetup`/`onReady`; extends `IRuntime`)

| Member | Signature | Notes |
|---|---|---|
| `getCommands()` | `(): IRibbonCommand[] \| undefined` | Last load's commands (after hooks); `undefined` until the first load finished. |
| `isRunning(commandId)` | `(id: string): boolean` | Whether that action's `onExecute` is running. |
| `reload()` | `(): Promise<void>` | Runs `onLoad` + hooks again in place. No overlay, previous commands stay until new ones arrive, the latest call wins. No-op unless status is `rendering`/`ready`. A throw opens the error dialog and keeps the old commands. |
| `hooks.commands` | `IHookPoint<RibbonCommandsHook>` | `add(hook, priority?)` returns its remover. |
| `events` | `IEventSubscriber<IRibbonEvents>` | See below. |
| `lifecycle`, `loading`, `executor`, `execute`, `notifications` | | From `IRuntime`; see `runtime.md`. |

`RibbonCommandsHook = (commands: IRibbonCommand[]) => void` — mutate the array in place (push, splice, change objects).

### `IRibbonEvents`

| Event | Fires |
|---|---|
| `onCommandsChanged()` | After a `reload()` brought new commands (not after the first load). |
| `onBeforeExecute(command: IRibbonActionCommand)` | Before an action's `onExecute` runs. |
| `onAfterExecute(command: IRibbonActionCommand)` | Once `onExecute` settled, resolved or thrown. |

Mount events (`onStatusChanged`, `onDestroyed`, …) are on `ribbon.lifecycle.events`; failures on `ribbon.executor.events.onExecuteFailed(error, title?)`.

### Behaviour

- First load: shimmer (`components.shimmer`) until `onLoad` settles. A synchronous `onLoad` draws without a visible shimmer.
- First load throws: `ErrorMessageBar` with **Details** and **Try again**; Try again mounts a new ribbon (new `IRibbon`, `onSetup` again).
- `onExecute` throws: error dialog (`components.executeError`), commands stay, button re-enabled, `onAfterExecute` still fires.
- Hooks run on every load, after `onLoad`, on a shallow copy of the returned array.

### `DatasetControl.Ribbon`

`IRibbonProps` without `onSetup`/`align`, plus:

| Prop | Default | Notes |
|---|---|---|
| `enableRefresh` | `true` | Adds **Refresh** (asks first when there are unsaved changes). |
| `enableSave` | `true` | Adds **Save** while the provider is dirty. |
| `enableDiscard` | `true` | Adds **Discard changes** while dirty. |

It reloads on every selection change and when the dirty state flips, is disabled while the provider loads, aligns `'end'` inside a `Header.End`/`Footer.End` region, and puts its own commands first (ids in `DATASET_CONTROL_RIBBON_COMMAND_IDS`: `save`, `discard`, `refresh`; labels `ribbon.save`, `ribbon.discard`, `ribbon.refresh`). Hook it through `control.ribbon` (`IDatasetControlRibbon`), there from `onSetup` on whether drawn or not: its `hooks.commands` apply to every load of the drawn ribbon, after the built-in commands, `reload()` reloads it (resolves at once while none is drawn), and `services.observe('ribbon', …)` reaches the drawn `IRibbon`. The `enable*` props are read on every load.

### Plain UI

| Component | Props |
|---|---|
| `Ribbon.Ui.CommandBar` | `commands: IUiCommand[]`, `align?`, `className?`, `components?: IRibbonComponents['commandBar']` |
| `Ribbon.Ui.Shimmer` | `align?`, `className?`, `components?: IRibbonComponents['shimmer']` |
| `CommandBar` | Fluent v8 `ICommandBarProps` + `align?: 'start' \| 'end'`. Menus/tooltips in the app theme, refits when its own box resizes, icon-only inside a compact provider (`WrapCompactProvider`, `BreakpointCompactProvider`). |

`IUiCommand`: `key`, `text`, `secondaryText?`, `iconName?`, `iconUrl?`, `iconOnly?`, `title?`, `disabled?`, `checked?`, `destructive?`, `commands?`, `onRenderMenu?({ onDismiss })`, `onExecute?({ shiftKey })`. `toCommandBarItem(command, imageIconClassName?)` converts one to a Fluent `ICommandBarItemProps`. `destructive: true` draws the command in the error colour: text and icon in the ribbon and its overflow menu, the icon in grid row commands. It puts the class `DESTRUCTIVE_COMMAND_CLASS` on the Fluent item.

## Extension points

### `components: IRibbonComponents`

| Piece | Slots | Default | Draws |
|---|---|---|---|
| `commandBar` | `onRender(props: ComponentProps<typeof Ribbon.Ui.CommandBar.Commands>)` | `<Ribbon.Ui.CommandBar.Commands {...props} />` | The bar. Props: `{ className, commands: IUiCommand[], align, imageIconClassName }`. |
| `shimmer` | `onRender(props: ComponentProps<typeof Ribbon.Ui.Shimmer.Bar>)` | `<Ribbon.Ui.Shimmer.Bar {...props} />` | Before the first load. Props: `{ className, width, isLoading, children? }`. |
| `mountError` | `onRender(props: IRuntimeMountErrorRenderProps)` | an `ErrorMessageBar` | Failed first load. Props: `{ title, details?, onOpenDetails?, onRetry? }`. |
| `executeError` | `onRender({ failures, onDismiss })` | `<RuntimeHost.Ui.ErrorDialog {...props} />` | Failed reloads and commands. |
| `container` | `onRender(props: HTMLAttributes<HTMLDivElement>)` | `<div {...props} />` | The ribbon's box. |
| `loadingOverlay` | `onRender`, `onRenderSpinner`, `onRenderText` | `<Overlay {...props} />`, `<LoadingOverlay.Spinner />`, `<LoadingOverlay.Text {...props} />` | While `ribbon.loading` is shown (your own `execute`/`loading.show`; the ribbon's own reloads and commands run without it). |

The commands reaching `commandBar.onRender` are already `IUiCommand`s: `key` = `id`, `text` = `label`, `title` = tooltip, `disabled` includes `disabled` prop and running state, `onExecute` runs the command through the runtime.

### Hooks

`ribbon.hooks.commands.add(hook: RibbonCommandsHook, priority?: number): () => void` — priority ascending (higher runs later), default `0`, ties run in add order. Applied on the next load: call `ribbon.reload()` to apply a hook added after the first load.

### Labels

Error UI: `errorMessageBar.details`, `errorMessageBar.tryAgain`, `runtimeExecuteError.title`. DatasetControl.Ribbon: `ribbon.save`, `ribbon.discard`, `ribbon.refresh`.

## Recipes

To reload when what the commands depend on changes:
```tsx
const InvoiceRibbon = (props: { status: 'Draft' | 'Sent', onSend: () => Promise<void> }) => {
    const ribbonRef = React.useRef<IRibbon>()
    React.useEffect(() => { ribbonRef.current?.reload() }, [props.status])
    const onLoad = (): IRibbonCommand[] => props.status === 'Draft'
        ? [{ id: 'send', label: 'Send', icon: { name: 'Send' }, onExecute: props.onSend }]
        : [{ id: 'remind', label: 'Send reminder', icon: { name: 'Mail' }, onExecute: props.onSend }]
    return <Ribbon.Root onLoad={onLoad} onSetup={ribbon => { ribbonRef.current = ribbon }} />
}
```

To add a command from code that does not own `onLoad`:
```tsx
const onSetup = (ribbon: IRibbon) => {
    ribbon.hooks.commands.add(commands => {
        commands.push({ id: 'history', label: 'History', icon: { name: 'History' }, onExecute: () => openHistory() })
    })
}
```

To disable every command, built-in ones included (a hook at the default priority runs after them):
```tsx
ribbon.hooks.commands.add(commands => {
    for (const command of commands) {
        command.disabled = isClosed()
    }
})
```

To remove a command by id:
```tsx
ribbon.hooks.commands.add(commands => {
    const index = commands.findIndex(command => command.id === 'delete')
    if (index >= 0) commands.splice(index, 1)
})
```

To keep a command on the bar when the rest overflow, put it in Fluent's `farItems`, which never overflow:
```tsx
const PINNED = ['save']
const components: IRibbonComponents = {
    commandBar: {
        onRender: props => <CommandBar
            className={props.className}
            align={props.align}
            items={props.commands.filter(command => !PINNED.includes(command.key)).map(command => toCommandBarItem(command, props.imageIconClassName))}
            farItems={props.commands.filter(command => PINNED.includes(command.key)).map(command => toCommandBarItem(command, props.imageIconClassName))} />,
    },
}
```
A command's `IUiCommand.key` is its `id`.

To track running commands:
```tsx
ribbon.events.addEventListener('onBeforeExecute', command => console.log('start', command.id))
ribbon.events.addEventListener('onAfterExecute', command => console.log('done', command.id))
```

To draw every command icon-only by wrapping the default render:
```tsx
const components: IRibbonComponents = {
    commandBar: {
        onRender: props => <Ribbon.Ui.CommandBar.Commands {...props} commands={props.commands.map(command => ({ ...command, iconOnly: true, title: command.title ?? command.text }))} />,
    },
    shimmer: {
        onRender: props => <Ribbon.Ui.Shimmer.Bar {...props} width={80} />,
    },
}
<Ribbon.Root onLoad={loadCommands} components={components} />
```

To act on the selected records in a DatasetControl:
```tsx
const DealsRibbon = () => {
    const provider = useDataProvider()
    //runs again on every selection
    const onLoad = async (ribbon: IRibbon): Promise<IRibbonCommand[]> => {
        const ids = provider.getSelectedRecordIds()
        return ids.length === 0 ? [] : [{ id: 'markWon', label: `Mark ${ids.length} as won`, icon: { name: 'Trophy2' }, onExecute: async () => {
            ids.forEach(id => provider.getRecordsMap()[id].setValue('stage', 4))
            await provider.save()
            await ribbon.reload()
        } }]
    }
    return <DatasetControl.Ribbon onLoad={onLoad} enableRefresh={false} />
}
```

To change a built-in DatasetControl command (in the DatasetControl's `onSetup`):
```tsx
const onSetup = (control: IDatasetControl) => control.ribbon.hooks.commands.add(commands => {
    const refresh = commands.find(command => command.id === DATASET_CONTROL_RIBBON_COMMAND_IDS.refresh)
    if (refresh) refresh.icon = { name: 'Sync' }
})
```

To draw a static bar with no runtime:
```tsx
const commands: IUiCommand[] = [
    { key: 'save', text: 'Save', iconName: 'Save', onExecute: () => save() },
    { key: 'more', text: 'More', commands: [{ key: 'export', text: 'Export', onExecute: () => exportAll() }] },
]
<Ribbon.Ui.CommandBar commands={commands} align='end' />
```

## Pitfalls

- **`reload()` before the first load does nothing**, and nothing after a failed first load. Keep a ref from `onSetup`/`onReady` and reload from an effect.
- **A hook added after the first load is not applied** until the next `reload()`.
- **Hooks mutate the objects `onLoad` returned.** Only the array is copied. If `onLoad` returns module-level constant commands, a hook that appends to `label` accumulates across reloads; return fresh objects or assign (not append) in hooks.
- **`onLoad` is not re-run when it changes.** The ribbon reads the latest function only when it loads; call `reload()` after state it depends on changes.
- **Ids drive the running state.** Two actions with the same `id` disable together; keep ids unique and stable.
- **No `App` above it.** Like every runtime control, `Ribbon` throws without the PCF context and theme `App` provides.
- **`DatasetControl.Ribbon` has no `onSetup`/`align` prop.** Use `control.ribbon.hooks` from the DatasetControl's `onSetup`; alignment follows the header region.
- **Try again creates a new `IRibbon`.** Refs and listeners set in `onSetup` are set again; ones set elsewhere point at the destroyed ribbon.
- **`placeholder` is not a ribbon piece.** Replace the loading state with `components.shimmer`.
- **`iconOnly` set in a slot loses the label.** Only `icon.only` gets the label as tooltip; set `title: command.title ?? command.text` too.
