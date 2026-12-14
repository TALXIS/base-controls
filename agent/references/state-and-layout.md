# State, layout, Fluent UI, isolated frames and PCF context

Cross-cutting plumbing every control relies on: the PCF context (`usePcfContext`: user, formatting, dialogs, data access), state persistence (`StateStore`, `stateKey`) that lets a control come back as the user left it, compact providers that fit parts to their box, notes on Fluent UI v8/v9, and `IsolatedFrame`, which runs content in its own iframe away from the page's global CSS.

## Imports

```ts
import { App, BreakpointCompactProvider, CompactContext, createIsolatedComponent, createIsolatedHost, DEFAULT_MAX_COMPACT_WIDTH, defineIsolatedContent, IIsolatedComponentParameters, IIsolatedComponentProps, IIsolatedFrameProps, IPcfContext, IsolatedFrame, IsolatedFrameScript, IStateDictionary, IStateStore, createPcfContext, PcfContextProvider, PcfHostContextProvider, StateContext, StateProvider, StateStore, useCompact, useCompactItem, useControlStateStore, useOpenErrorDialog, usePcfContext, useResizeEffect, useStateStore, WrapCompactProvider } from '@talxis/base-controls'
```

## Minimal usage

```tsx
import React from 'react'
import ReactDOM from 'react-dom'
import { IconButton, DefaultButton, TextField } from '@fluentui/react'
import { App, IStateDictionary, StateStore, TooltipHost, useCompact, useControlStateStore, usePcfContext, WrapCompactProvider } from '@talxis/base-controls'

//a draft that survives unmount, kept under its stateKey
const DraftNote = () => {
    const store = useControlStateStore('draftNote')
    const [text, setText] = React.useState(store.get<string>('text') ?? '')
    return <TextField multiline value={text} onChange={(_, value = '') => { setText(value); store.set('text', value) }} />
}

//a labelled button while the row fits, an icon once it would wrap
const Action = (props: { text: string; iconName: string }) => {
    const isCompact = useCompact()
    return isCompact
        ? <TooltipHost content={props.text}><IconButton iconProps={{ iconName: props.iconName }} ariaLabel={props.text} /></TooltipHost>
        : <DefaultButton text={props.text} iconProps={{ iconName: props.iconName }} />
}

const Archive = () => {
    const { navigation } = usePcfContext()
    const archive = async () => {
        const { confirmed } = await navigation.openConfirmDialog({ title: 'Archive', text: 'Archive the note?' })
        if (confirmed) await navigation.openAlertDialog({ text: 'Archived.' })
    }
    return <DefaultButton text='Archive' onClick={() => { archive() }} />
}

const Notes = () => <>
    <WrapCompactProvider style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <Action text='New note' iconName='Add' />
        <Action text='Share' iconName='Share' />
        <Archive />
    </WrapCompactProvider>
    <DraftNote />
</>

//the dictionary the store writes into: save it as JSON to keep state across sessions
const state: IStateDictionary = {}
const store = new StateStore({ state })

ReactDOM.render(<App stateStore={store}><Notes /></App>, document.getElementById('root'))
```

## API

### PCF context

| Name | Signature | Notes |
|---|---|---|
| `App` | props `{ userSettings?, … }` (`setup.md`) | The root of every app; renders a `PcfContextProvider` with its `userSettings` |
| `PcfContextProvider` | props `{ userSettings?: { lcid?, formatInfoCultureName? }, children }` | Builds the stand-in context, again when `lcid` or `formatInfoCultureName` changes, so `usePcfContext()` sees the change. Inside `App`, only for a part that needs a context of its own |
| `PcfHostContextProvider` | props `{ context: ComponentFramework.Context<any>, children }` | The host's PCF context with the library's `formatting`, rebuilt every render; `PcfApp` renders it |
| `usePcfContext()` | `() => IPcfContext` | Throws outside a provider |
| `useOpenErrorDialog()` | `() => (error: { title: string; details: string }) => Promise` | Opens `navigation.openErrorDialog` |
| `createPcfContext(parameters?)` | `({ userSettings?, xrm?: Xrm.XrmStatic }) => IPcfContext` | The stand-in context outside React (tests, scripts); `webAPI`, `navigation` and `utils` come from `xrm`, a new stand-in when left out |
| `IPcfContext` | `ComponentFramework.Context & { formatting: IFormatting }` | |

| Member | With a PCF `context` (`PcfHostContextProvider`) | Without (built by `App` or `PcfContextProvider`) |
|---|---|---|
| `formatting` | Always the library's own, from `userSettings.languageId` + `formatInfoCultureName`; also written into `userSettings.numberFormattingInfo`/`dateFormattingInfo` | From `userSettings` prop (`1033`, `'en-US'` defaults): `formatDateShort(date, includeTime)`, `formatDecimal(n, precision)`, `formatCurrency(n, precision)`, ... |
| `userSettings` | host's | `lcid`, `formatInfoCultureName`, empty user |
| `navigation` | host's | From `window.Xrm` if present; else `openAlertDialog`/`openConfirmDialog`/`openErrorDialog` use the browser's own dialogs, the rest throw |
| `webAPI`, `utils` | host's | From `window.Xrm` if present; else throw (load data through your own providers) |
| `mode` | host's | Enabled, visible, `setControlState` accepted |
| `device`, `resources`, `factory` | host's | Stand-ins: `device.*`, `resources.*` and `factory.getPopupService` throw; `factory.requestRender()` does nothing |

### State persistence

| Name | Signature | Notes |
|---|---|---|
| `IStateStore` | `get<T>(id) => T \| undefined`, `set<T>(id, value)`, `delete(id)`, `scope(id) => IStateStore` | A tree of plain data |
| `StateStore` | `new StateStore({ state?: IStateDictionary })` | Writes into the dictionary you pass (in place) |
| `App`'s `stateStore` | `IStateStore` | The store for the whole app; a new in-memory one when left out |
| `StateProvider` | props `{ store?: IStateStore, children }` | The given store, or a new in-memory one. Inside `App`, only to hand a part a store of its own, such as a parent's scope |
| `useStateStore()` | `() => IStateStore` | Nearest store; inside a `DatasetControl` it is the store of the open view |
| `useControlStateStore(stateKey)` | `(string \| undefined) => IStateStore` | `useStateStore().scope(stateKey)`, read once at mount; without a key a throwaway store |
| `StateContext` | `React.Context<IStateStore>` | Default value is one page-wide `StateStore`, used only with no `App` or `StateProvider` above |
| `stateKey` prop | `string` | On `DatasetControl`, the grids, `TaskGantt` and `TaskGantt.Split`: the scope id the control keeps its state under |

The provider's state (sort, filter, search, page) is written into the store when the control is destroyed, so a snapshot of the store taken while it is drawn does not hold the current sort or page. Without a `stateKey` a `DatasetControl` keeps a store of its own for the component's life: each view's search, page and selection survive `loadView`, `reload` and Try again, but not an unmount.

A `DatasetControl` with `stateKey='deals'` keeps `{ deals: { viewId, views: { [viewId]: { provider, parts: { grid } } } } }` (provider = sorting, filtering, search, paging; grid = column widths, order, ...).

### Compact layout

| Name | Signature | Notes |
|---|---|---|
| `useCompact()` | `() => boolean` | `false` outside a provider |
| `WrapCompactProvider` | `div` props | Compact once its children wrap to a second line; full size again once wider than when it wrapped. Starts compact for the first measure. The box must allow wrapping (`flexWrap: 'wrap'`) |
| `useCompactItem()` | `() => void` | Call in an item of a `WrapCompactProvider` that can disappear; its removal makes the rest retry full size |
| `BreakpointCompactProvider` | `div` props + `maxCompactWidth?: number` | Compact while the box's `offsetWidth <= maxCompactWidth` (default `DEFAULT_MAX_COMPACT_WIDTH` = 479) |
| `CompactContext` | `React.Context<boolean>` | `<CompactContext.Provider value={false}>` pins a part full size (or `true` compact) |
| `useResizeEffect(ref, effect)` | `(RefObject<HTMLElement>, () => void) => void` | Runs after every render and every resize, before paint |

Already compact-aware: base-controls' `CommandBar` (icons only when compact) and the `DatasetControl` header (a compact provider).

### Fluent UI

| Topic | Rule |
|---|---|
| Version | Fluent UI v8 (`@fluentui/react` <= 8.121.5). Themes are Fluent `ITheme`; styles are `mergeStyleSets` |
| Icons | `App` calls `initializeIcons()` once per window; render `App` in each frame too |
| Use base-controls' versions | `CommandBar` (folds on its own box resize, icon-only when compact, `align`), `ComboBox`, `DatePicker`, `TimePicker`, `TagPicker`, `Callout`, `ContextualMenu`, `TooltipHost`, `Panel`, `Dialog` (all drawn in the app theme, same props as Fluent's), `Spinner` (v9 look), `useSurfaceMenuProps(menuProps)` for a Fluent button's `menuProps`, `getThemedContextualItems(items, theme)`, `useTheme()` |
| Fluent v9 | Not used by the library. A PCF host's v9 tokens become a v8 theme via `createThemeBuilder({ fluentDesignLanguage })`. v9 components you render (e.g. in slots) need their own `FluentProvider` from `@fluentui/react-components` |

### Isolated frame

| Name | Signature | Notes |
|---|---|---|
| `createIsolatedComponent(key, Content, parameters?)` | `<TProps>(string, ComponentType<TProps>, IIsolatedComponentParameters?) => ComponentType<TProps & IIsolatedComponentProps>` | One bundle for page and frame: on the page returns the host, in the frame registers `Content`. Call at module level |
| `createIsolatedHost(key, parameters?)` | `<TProps>(string, IIsolatedComponentParameters?) => ComponentType<TProps & IIsolatedComponentProps>` | Page side only, when the content is a separate script |
| `defineIsolatedContent(key, Content)` | `<TProps>(string, ComponentType<TProps>) => void` | Frame side; does nothing outside a frame; throws if `key` is registered twice |
| `IIsolatedComponentParameters` | `{ scripts?: IsolatedFrameScript[]; prepareWindow?: (frameWindow: Window) => void }` | `scripts` default: the classic script the library was loaded from |
| `IsolatedFrameScript` | `string \| { src: string; type: 'module' }` | |
| `IIsolatedComponentProps.frame` | `{ className?, title?, height? }` | `height` (`'400px'`, `'100%'`) read at mount; without it the iframe follows its content's height. Every other prop goes to the content |
| `IsolatedFrame.Host` | `{ parameters: IIsolatedFrameParameters, contentProps, className?, title?, height? }` | The adapter the factories draw: the iframe, and an error state with **Try again** if it fails to load |
| `IsolatedFrame.Ui.Frame` | `{ className?, height?, title?, onLoad?(iframe) }` | The bare iframe UI part |

The frame is same-origin (`srcdoc`): props and callbacks cross as live objects; the page's Fluent styles are mirrored in; `lang`/`dir` copied. If loading fails the host shows an error state with **Try again** (fresh iframe).

## Extension points

- `IStateStore`: implement it to back state with your own storage (only `get`, `set`, `delete`, `scope`).
- `prepareWindow(frameWindow)`: put globals (`Xrm`, config) on a frame before its scripts run.
- `PcfHostContextProvider context={...}`: hand any object shaped like `ComponentFramework.Context` to override host surfaces (e.g. your own `navigation`) for every control below it.

## Recipes

**To restore a list where the user left it:**
```tsx
<App stateStore={store}>
    <DatasetControl.Root stateKey='deals' onLoad={loadDeals}>
        <DatasetControl.Body><Grid.ClientSide stateKey='grid' /></DatasetControl.Body>
    </DatasetControl.Root>
</App>
```

**To keep state across sessions (localStorage):**
```tsx
const state: IStateDictionary = JSON.parse(localStorage.getItem('app-state') ?? '{}')
const store = new StateStore({ state })
//controls write as they unmount, so save on page hide
window.addEventListener('pagehide', () => localStorage.setItem('app-state', JSON.stringify(state)))

ReactDOM.render(<App stateStore={store}><Deals /></App>, document.getElementById('root'))
```

**To keep state for the session in a PCF:** build `new StateStore({ state })` over the dictionary `init` receives; in `destroy`, unmount React first, then `context.mode.setControlState(state)` (see pcf.md). `PcfReactEntry` does this.

**To nest a child's state inside its parent's entry:**
```tsx
const Planner = () => {
    const store = useControlStateStore('planner')
    return <StateProvider store={store}><DraftNote /></StateProvider>
}
```

**To switch tabs to a dropdown on narrow boxes:**
```tsx
const Sections = () => useCompact() ? <Dropdown options={SECTIONS} /> : <Pivot>{/* ... */}</Pivot>
<BreakpointCompactProvider style={{ width: '100%' }}><Sections /></BreakpointCompactProvider>
```

**To format values for the user:**
```tsx
const { formatting } = usePcfContext()
formatting.formatDateShort(new Date('2026-03-15T14:30'), true)
formatting.formatCurrency(12480.5, 2)
```

**To isolate a control from the page's CSS (one bundle):** in a PCF prefer `PcfReactEntry`, `createPcfFrame` (pcf.md), which render `PcfApp` in the frame.
```tsx
import { mergeStyles } from '@fluentui/react'

const FRAME_ROOT_CLASS = mergeStyles({ height: '100%' })

//renders inside the frame, a window of its own
const FramedDeals = (props: { theme: ITheme }) => <App appTheme={props.theme} className={FRAME_ROOT_CLASS}><Deals /></App>
export const IsolatedDeals = createIsolatedComponent<{ theme: ITheme }>('deals', FramedDeals)
//page: <IsolatedDeals theme={useTheme()} frame={{ title: 'Deals', height: '400px' }} />
```

**To isolate with a separate frame entry (ES modules / Vite):**
```tsx
//page
const IsolatedDeals = createIsolatedHost<{ theme: ITheme }>('deals', {
    scripts: [{ src: '/src/deals-frame.ts', type: 'module' }],
    prepareWindow: frameWindow => Object.assign(frameWindow, { Xrm: window.Xrm }),
})
//deals-frame.ts
defineIsolatedContent('deals', FramedDeals)
```

**To build a context for a test:** `const context = createPcfContext({ userSettings: { lcid: 1029, formatInfoCultureName: 'cs-CZ' } })`.

## Pitfalls

- **Scope id overwritten.** Do not `set`/`delete` an id you also use as a `scope`: the scope keeps writing to the detached old entry.
- **`stateKey` changed after mount is ignored.** It is read once; remount with a new `key` to switch scope.
- **State lost on reload.** A `StateStore` lives as long as its provider (or the page). Serialize the dictionary you passed in; values are plain data.
- **Saving too early.** Controls write their state as they unmount; save after `ReactDOM.unmountComponentAtNode`, not before.
- **Child state in the wrong place.** A child's `stateKey` scopes from the nearest store, not from its parent's scope; hand the parent's scope down in a `StateProvider`.
- **`WrapCompactProvider` never compacts.** Its box must wrap (`display: 'flex', flexWrap: 'wrap'`); a non-wrapping row never reports a second line.
- **Compact sticks after removing an item.** The removed item must call `useCompactItem()`.
- **Breakpoint off by padding.** `BreakpointCompactProvider` measures `offsetWidth` (padding and border included).
- **Controls ignore a new culture.** `usePcfContext()` updates immediately, but a mounted grid keeps the context it mounted with; remount with `key`.
- **`window.Xrm` gets faked.** Without `window.Xrm`, the first `App` or `PcfContextProvider` installs a stand-in globally; its `webAPI`/`openForm`/`navigateTo` throw.
- **Frame: "The frame has no script to load; pass `scripts`."** The default script is `document.currentScript` at library load, which is unset for ES modules and chunked builds. Pass `scripts`.
- **Frame: no icons / no theme.** The frame is a separate window: render `App` inside the content and pass the theme as a prop for its `appTheme`.
- **Frame: `instanceof` fails.** Objects from the page belong to the page's realm (`error instanceof Error` is false); read fields instead.
- **Frame: popups clipped, shortcuts dead.** Callouts cannot leave the iframe; key and click events stay inside it.
- **Frame: content does not fill a fixed `height`.** The frame's document fills it, the content does not: give the content's `App` a `className` with `height: '100%'` and its control `height='100%'`.
- **Frame: new globals not seen.** `prepareWindow` runs once, as the frame loads, and `frame.height` is read at mount; remount the host with a new `key` to change them.
- **Frame: global read on the page, not in the frame.** Inside the content `window` is the frame's own window; module-level code of a one-bundle app runs in both.
- **Frame is not a security boundary.** Same origin; it isolates styles and globals only.
- **Fluent `CommandBar`/`Callout` in a themed area** draw in the local theme and fold only on window resize; use base-controls' versions.
