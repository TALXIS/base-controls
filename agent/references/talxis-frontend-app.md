# A React app or a code app

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers packages, the React version, the `App` root and what an app outside a PCF has and lacks.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

Set up a web app on the library: a plain React app, a Power Apps code app, or an HTML page inside a model-driven app. For a PCF control read `talxis-frontend-pcf.md` instead. When this is done, lay out the page with `talxis-frontend-design.md` and load records with `talxis-frontend-data.md`.

## A new app

```bash
npm install @talxis/frontend @fluentui/react@8.121.5 react@17 react-dom@17
npm install --save-dev typescript vite @vitejs/plugin-react @types/react@17 @types/react-dom@17
```

`index.html` gives the page its height; every control that fills the window needs it:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Orders</title>
    <style>html, body, #root { height: 100%; margin: 0; }</style>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

`src/main.tsx`:

```tsx
import ReactDOM from 'react-dom'
import { mergeStyles } from '@fluentui/react'
import { App } from '@talxis/frontend'
import { Orders } from './Orders'

const APP_CLASS = mergeStyles({ height: '100%', display: 'flex', flexDirection: 'column' })
//dates, numbers and money in the user's culture; the wording stays English
const USER_SETTINGS = { formatInfoCultureName: navigator.language }

ReactDOM.render(<App className={APP_CLASS} userSettings={USER_SETTINGS}><Orders /></App>, document.getElementById('root'))
```

`Orders` is the list in `talxis-frontend.md`, "3. How the pieces fit", with `height='100%'`.

`tsconfig.json`: `"strict": true`, `"jsx": "react-jsx"`, `"moduleResolution": "bundler"`, `"skipLibCheck": true`. When it sets `types`, add `"powerapps-component-framework"` and `"xrm"` to the list: the package installs them, and column and record types need them.

CSS: none to import, except `import 'leaflet/dist/leaflet.css'` for `Map.Leaflet`. The grid and the Gantt bring their own.

## React version

| React | |
|---|---|
| 16.8 to 17 | The versions the package declares. Take 17 for a new app |
| 18 | Works, also with `createRoot` and `StrictMode`, but npm refuses the install without the `overrides` below. Use it when something else in the app needs it, such as React Router 7 or a code app starter |
| 19 | Does not work: it has no `ReactDOM.render`, which the library calls |

React 18 in `package.json`:

```json
"overrides": {
  "@talxis/frontend": { "react": "$react", "react-dom": "$react-dom" }
}
```

`@fluentui/react` must be 8.121.5 or lower. Do not install `@talxis/client-libraries`: a second copy beside the library's own breaks `instanceof` checks and shared caches. Everything in it comes from `@talxis/frontend/data`.

## A Power Apps code app

A code app (`power.config.json`, `@microsoft/power-apps`) is a React app like any other: `App` at the root, no `window.Xrm`, no PCF context. Its records come from the services it generates, through a provider you write: `talxis-frontend-data.md`, "Code app: a small table". `FetchXmlDataProvider` and the Dataverse and TALXIS stores do not work in it.

**The starter still has the library's old package.** A freshly scaffolded code app lists `@talxis/base-controls` and `@talxis/client-libraries` 1.x, and its build can fail on them. Move it before you write anything:

1. In `package.json` remove `@talxis/base-controls` and `@talxis/client-libraries`, add `@talxis/frontend`, and replace the `overrides` entry with the one above. Keep React 18: the starter's router, query and state packages need it.
2. Delete `src/providers/pcf-provider.tsx`, `src/providers/pcf-host.ts` and `src/providers/theme-provider.tsx`, the demo page and what only it uses. `App` gives the controls all of that.
3. Make `App` the root, with your router and query provider inside it:

```tsx
import { mergeStyles } from '@fluentui/react'
import { App } from '@talxis/frontend'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'

const APP_CLASS = mergeStyles({ height: '100%', display: 'flex', flexDirection: 'column' })
const USER_SETTINGS = { formatInfoCultureName: navigator.language }

export const Root = () => <App className={APP_CLASS} userSettings={USER_SETTINGS}>
    <RouterProvider router={router} />
</App>
```

4. In `src/router.tsx` remove the `setHostNavigate` call. Keep the lines that work out `basename`: the app does not route without them inside Power Apps.
5. Replace `src/index.css` with `html, body, #root { height: 100%; margin: 0; }`.
6. Build before you go on.

The host hands the library nothing about the user, so the culture is yours to set, as above. To follow the user's dark mode, pass `App` a dark `appTheme` (`talxis-frontend-theming.md`).

Opening the app outside Power Apps, such as in a test, the generated services reach no server. Put the calls behind one file of your own (`src/data/loans.ts`), so a test can stand in for it.

## An HTML page inside a model-driven app

An HTML web resource finds Dataverse on its parent page. Hand it over before `App` renders, and `FetchXmlDataProvider` and the Dataverse stores work:

```tsx
import ReactDOM from 'react-dom'
import { App } from '@talxis/frontend'
import { Page } from './Page'

window.Xrm = window.parent.Xrm
ReactDOM.render(<App><Page /></App>, document.getElementById('root'))
```

## `App`

| Prop | Type | Left out |
|---|---|---|
| `userSettings` | `{ lcid?: number; formatInfoCultureName?: string }` | English, `'en-US'`. `formatInfoCultureName` decides how dates, numbers and money are written. `lcid` picks the language of month and day names and of a FormXml's labels |
| `labels` | `{ labels }` or `{ service }` | The controls' English wording (`talxis-frontend-localization.md`) |
| `appTheme` | `ITheme` | Fluent's default blue on white (`talxis-frontend-theming.md`) |
| `stateStore` | `IStateStore` | A store in memory, gone on reload (`talxis-frontend-state.md`) |
| `className` | `string` | On the `div` that `App` paints |

Render `App` once, around everything. It also loads Fluent's icons, so never call `initializeIcons()`. It is made of `PcfContextProvider`, `StateProvider`, `AppThemeProvider` and `LabelsProvider`; use one of those inside the app only for a part that differs, such as `LabelsProvider` for other wording or `PcfContextProvider` for another culture. A control without them throws, for example *need an AppThemeProvider above them*.

A mounted control keeps the theme, culture and labels it started with. After changing one, remount it with a new `key`.

## The context: `usePcfContext()`

Controls and your own components read the user and the host from it.

| Member | In a React or code app |
|---|---|
| `formatting` | The library's, in the user's culture: `formatCurrency(n)`, `formatDecimal(n)`, `formatDateShort(date)`, `parser`, … `formatTime(date)` writes the date too; for a time alone use `date.toLocaleTimeString(formatting.formatInfoCultureName, { timeStyle: 'short' })`. More: `talxis-frontend-records.md`, "Formatting" |
| `userSettings` | From `App`; the user's id and name are empty |
| `navigation.openAlertDialog`, `openConfirmDialog`, `openErrorDialog` | The browser's own `alert` and `confirm`; see below |
| `navigation.openForm`, `navigateTo`, `openUrl`, `openFile` | Throw: open a `Form` in a `Panel` instead (`talxis-frontend-dataset-control.md`) |
| `webAPI`, `utils`, `device`, `resources` | Throw: load records through a provider |

`App` also puts a stand-in on `window.Xrm` when the page has none, and its calls throw. So `!!window.Xrm` does not tell you that you are in a model-driven app; decide before `App` renders.

Not available outside Power Apps, besides these: the `createDataverse…` and `createTalxis…` modules and stores (use the `createMemory…` ones or your own store), and `PcfApp` and the PCF entries.

## Dialogs in the app's theme

Failed commands, delete questions and messages of the controls go through `navigation`, which outside Power Apps means the browser's grey boxes. Put this inside `App`, around the page, and they become dialogs of the app:

```tsx
import * as React from 'react'
import { DefaultButton, DialogFooter, PrimaryButton } from '@fluentui/react'
import { Dialog, PcfHostContextProvider, usePcfContext } from '@talxis/frontend'

interface IQuestion {
    title: string
    text?: string
    confirmText?: string
    cancelText?: string
    onClose: (isConfirmed: boolean) => void
}

export const AppDialogs = (props: { children: React.ReactNode }) => {
    const context = usePcfContext()
    const [question, setQuestion] = React.useState<IQuestion>()
    const navigation = React.useMemo(() => {
        const ask = (question: Omit<IQuestion, 'onClose'>) => new Promise<boolean>(resolve => setQuestion({
            ...question,
            onClose: isConfirmed => {
                setQuestion(undefined)
                resolve(isConfirmed)
            },
        }))
        const overrides: Partial<ComponentFramework.Navigation> = {
            openAlertDialog: async (alert: Xrm.Navigation.AlertStrings) => { await ask({ title: alert.title ?? alert.text, text: alert.title ? alert.text : undefined }) },
            openConfirmDialog: async ({ title, text, confirmButtonLabel, cancelButtonLabel }) => ({
                confirmed: await ask({ title: title ?? text, text: title ? text : undefined, confirmText: confirmButtonLabel, cancelText: cancelButtonLabel ?? 'Cancel' }),
            }),
            openErrorDialog: async ({ message, details }) => { await ask({ title: message ?? 'Something went wrong', text: details }) },
        }
        return Object.assign(Object.create(context.navigation), overrides) as ComponentFramework.Navigation
    }, [context.navigation])
    return <PcfHostContextProvider context={{ ...context, navigation }}>
        {props.children}
        {question && <Dialog hidden={false} onDismiss={() => question.onClose(false)} dialogContentProps={{ title: question.title, subText: question.text }}>
            <DialogFooter>
                <PrimaryButton text={question.confirmText ?? 'OK'} onClick={() => question.onClose(true)} />
                {question.cancelText && <DefaultButton text={question.cancelText} onClick={() => question.onClose(false)} />}
            </DialogFooter>
        </Dialog>}
    </PcfHostContextProvider>
}
```

Two boxes stay the browser's, because the library opens them itself: the question about unsaved changes, and the one that asks for the name of a personal view.

## Pitfalls

- **Squares instead of icons**: something is drawn outside `App`, or in an iframe without its own `App`.
- **"Hooks can only be called inside the body of a function component"**: two copies of React, usually from linking the library locally.
- **A watermark and red *AG Grid Enterprise* lines in the console**: a grid feature that needs a licence key (`talxis-frontend-grid.md`, "Licence").
- **A control that is one row high or empty**: a box above it has no height (`talxis-frontend-design.md`, "Fill the window").
