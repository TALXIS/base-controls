# Run content in a frame of its own

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers drawing a part of a page inside an iframe, so that the page's global styles and scripts do not reach it.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

Read this when a page you do not control has global CSS or globals that break the controls, or when two versions of React or Fluent UI must live side by side. In a PCF do not use it by hand: `PcfReactEntry` draws in a frame when asked to (`talxis-frontend-pcf.md`). In an app of your own you rarely need it; a frame loads its own copy of the code and has the limits below.

## A list in a frame, in a Vite app

The page draws a host; the frame loads a second entry, which registers what the host shows under the same key. Props and callbacks cross as they are.

`src/deals-frame.tsx`, which runs inside the frame:

```tsx
import { mergeStyles } from '@fluentui/react'
import { App, DatasetControl, defineIsolatedContent, Grid, type ITheme } from '@talxis/frontend'
import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'

const loadDeals = async () => ({
    provider: new MemoryDataProvider({
        dataSource: [{ dealid: 'd1', name: 'Contoso: CRM rollout' }, { dealid: 'd2', name: 'Fabrikam: support plan' }],
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
        columns: [{ name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true }],
    }),
})

const APP_CLASS = mergeStyles({ height: '100%' })

//the frame is a window of its own, so it needs an App of its own
const FramedDeals = (props: { theme: ITheme; onOpen: (dealId: string) => void }) => <App appTheme={props.theme} className={APP_CLASS}>
    <DatasetControl.Root onLoad={loadDeals} height='100%'>
        <DatasetControl.Body>
            <Grid.ClientSide onSetup={grid => grid.hooks.openRecord.add(request => {
                request.isHandled = true
                props.onOpen(request.record.getRecordId())
            })} />
        </DatasetControl.Body>
    </DatasetControl.Root>
</App>

defineIsolatedContent('deals', FramedDeals)
```

`src/main.tsx`, the page:

```tsx
import ReactDOM from 'react-dom'
import { App, createIsolatedHost, useTheme, type ITheme } from '@talxis/frontend'

//set in vite.config.js
declare const DEALS_FRAME_ENTRY: string

const Deals = createIsolatedHost<{ theme: ITheme; onOpen: (dealId: string) => void }>('deals', {
    scripts: [{ src: DEALS_FRAME_ENTRY, type: 'module' }],
    //what Vite's React plugin looks for in development
    prepareWindow: frameWindow => { Object.assign(frameWindow, { $RefreshReg$: () => undefined, $RefreshSig$: () => (type: unknown) => type }) },
})

const Page = () => <Deals theme={useTheme()} onOpen={dealId => { window.location.hash = dealId }} frame={{ title: 'Deals', height: '400px' }} />

ReactDOM.render(<App><Page /></App>, document.getElementById('root'))
```

`vite.config.js`: the source file in development, a file with a fixed name in a build:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
    plugins: [react()],
    define: { DEALS_FRAME_ENTRY: JSON.stringify(command === 'serve' ? '/src/deals-frame.tsx' : './deals-frame.js') },
    build: {
        rollupOptions: {
            input: { main: 'index.html', 'deals-frame': 'src/deals-frame.tsx' },
            output: { entryFileNames: entry => entry.name === 'deals-frame' ? '[name].js' : 'assets/[name]-[hash].js' },
        },
    },
}))
```

The path in a build is relative to the page's address. Write it from the root (`/app/deals-frame.js`) when the app has routes with slashes.

## One classic script for the page and the frame

When the bundler makes a single script that is not an ES module, both sides fit in one file and no `scripts` are needed: the frame loads the script the page is running.

```tsx
const FramedTotals = (props: { theme: ITheme; total: string }) => <App appTheme={props.theme}><h2>{props.total}</h2></App>

export const Totals = createIsolatedComponent<{ theme: ITheme; total: string }>('totals', FramedTotals)
```

Call it at the top of a module, never inside a component. All other top-level code of the bundle runs in the frame as well, so the code that draws the page must not fail there: `const root = document.getElementById('root')`, and render only when it is found.

## Reference

| Name | Does |
|---|---|
| `createIsolatedHost<TProps>(key, { scripts?, prepareWindow? })` | The component for the page. Takes the content's props and `frame` |
| `defineIsolatedContent<TProps>(key, Content)` | Registers the content in the frame; does nothing outside one. The same key twice throws |
| `createIsolatedComponent<TProps>(key, Content, { scripts?, prepareWindow? })` | Both in one |
| `scripts` | URLs of classic scripts, or `{ src, type: 'module' }`, loaded in order. Default: the classic script the library came in |
| `prepareWindow(frameWindow)` | Runs once before the scripts, to give the frame's window what its code reads, such as `Xrm` or a configuration |
| `frame` prop | `{ title?, className?, height? }`. `title` is the accessible name. With a `height` (`'400px'`, `'100%'`) the content's document fills it; without one the frame grows with its content |

If the frame cannot load, an error with **Try again** stands in its place, which starts with a fresh frame. The page needs an `App` for it.

## What is different inside a frame

- **It is another window.** `window`, `document` and module variables are the frame's own. Pass what the content needs as props, or through `prepareWindow`.
- **Nothing is inherited from the page's React tree:** no theme, labels, state store or PCF context. Give the frame's `App` its `appTheme`, `labels`, `userSettings` and `stateStore`.
- **Popups end at its edge.** Menus, callouts, panels and dialogs cannot leave the frame. Give it room, or open them on the page through a callback.
- **Keyboard and mouse events stay in it.** Shortcuts the page listens for do not arrive.
- **`instanceof` fails** for what came from the page: an `Error` or `Date` made there is not one here. Read fields and call methods instead.
- **It isolates styles and globals, it does not protect.** The frame has the page's origin and full access to it. The page's Fluent UI styles are copied in on purpose, for controls the page's host draws inside the frame.

## Pitfalls

- **"The frame has no script to load; pass `scripts`."** The library came as an ES module, as in every Vite app.
- **"The frame's scripts registered no frame as …"** The keys differ, or the script failed before it registered. Look at the console: in development with Vite it is the React plugin, when `prepareWindow` is missing.
- **The content does not fill the frame's height.** The frame's document does; the `App` in it needs `height: '100%'` and so does the control.
- **A new `height` or `prepareWindow` does nothing.** Both are read as the frame is drawn. Give the host another `key`.
