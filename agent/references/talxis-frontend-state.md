# State: remember what the user did

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers state: `stateKey`, `StateStore` and keeping the state across sessions.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

Controls can come back as the user left them: same view, sorting, filter, page, scroll. Read this file when a list should remember that after the user visits another page or closes the browser. Views that users save by name are something else: `talxis-frontend-views.md`.

## Keep a list's state across sessions

Give each control a `stateKey`, hand `App` a store, and write the store down when the page goes:

```tsx
import ReactDOM from 'react-dom'
import { mergeStyles } from '@fluentui/react'
import { App, createSortingModule, DatasetControl, Grid, StateStore } from '@talxis/frontend'
import type { IStateDictionary } from '@talxis/frontend'
import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'

const STORAGE_KEY = 'contoso.sales.state.v1'

const loadDeals = async () => ({
    provider: new MemoryDataProvider({
        dataSource: [{ dealid: 'd1', name: 'Contoso renewal' }, { dealid: 'd2', name: 'Fabrikam rollout' }],
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
        columns: [{ name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText }],
    }),
})

const gridModules = [createSortingModule()]

const Deals = () => <DatasetControl.Root stateKey='deals' onLoad={loadDeals} height='100%'>
    <DatasetControl.Body>
        <Grid.ClientSide stateKey='grid' modules={gridModules} />
    </DatasetControl.Body>
</DatasetControl.Root>

const readState = (): IStateDictionary => {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    }
    catch {
        return {}
    }
}

const APP_CLASS = mergeStyles({ height: '100%', display: 'flex', flexDirection: 'column' })
const root = document.getElementById('root')!
const state = readState()
//writes into state in place
const store = new StateStore({ state })

const render = () => ReactDOM.render(<App className={APP_CLASS} stateStore={store}><Deals /></App>, root)

window.addEventListener('pagehide', () => {
    //a list writes its sorting, filter and page as it unmounts
    ReactDOM.unmountComponentAtNode(root)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
})

//the browser can bring the page back from its cache
window.addEventListener('pageshow', event => {
    if (event.persisted) {
        render()
    }
})

render()
```

`JSON.stringify(state)` **without** the unmount misses the open list: while a list is on screen the store knows only which view is open.

In React 18 call `root.unmount()` of the `createRoot` root, and create a new root when the page comes back. Taking the lists off the page with a state change works only inside `flushSync(() => setIsLeaving(true))`; without it the page is gone before React unmounts them.

## How long state lives

| You give | A list remembers |
|---|---|
| Nothing | Sorting, filter, search, page and columns of each view, across view changes and `reload()`, until it unmounts |
| `stateKey` on the list | The same after it unmounts, as long as `App` is on the page. Enough for going to another page of the app and back |
| `stateKey` and a `stateStore` you write down | The same after the browser is closed |

Unsaved edits, messages and open panels are never kept.

## What is kept under a `stateKey`

| Control | Keeps |
|---|---|
| `DatasetControl.Root` | The open view, and for each view: columns with order, width, visibility, grouping and totals; sorting; filter; search; page; page size; selection |
| `Grid.*` | Scroll position, focused cell and open groups, for each view of the list around it. Without the key the grid starts at the top after every reload |
| `TaskGantt`, `TaskGantt.Split` | Zoom, date in view and options of the chart; the width of the split |

- Keys inside a `DatasetControl` are its own: every list can use `stateKey='grid'`. Keys of lists must differ from one another.
- `stateKey` is read once, at mount. For state per parent record use ``key={accountId} stateKey={`deals-${accountId}`}``.
- **Kept state wins over your code.** After you change a view's columns, filter or sorting, users still see what was kept. Give the view a new `id`, change `STORAGE_KEY`, or call `store.delete('deals')` before the list mounts.

## Keep state of your own component

```tsx
import { useState } from 'react'
import { Toggle } from '@fluentui/react'
import { useControlStateStore } from '@talxis/frontend'

export const CompactRowsToggle = () => {
    const store = useControlStateStore('compactRows')
    const [isCompact, setIsCompact] = useState(store.get<boolean>('isCompact') ?? false)

    const onChange = (_event: React.MouseEvent<HTMLElement>, checked = false) => {
        setIsCompact(checked)
        store.set('isCompact', checked)
    }

    return <Toggle label='Compact rows' inlineLabel checked={isCompact} onChange={onChange} />
}
```

Inside a `DatasetControl` the store belongs to the open view, so each view has its own value. Keep plain data only: strings, numbers, booleans, arrays, objects. Setting a value does not render anything again.

| API | |
|---|---|
| `new StateStore({ state? })` | A store over your dictionary, written in place |
| `IStateStore` | `get(id)`, `set(id, value)`, `delete(id)`, `scope(id)`: a store inside this one. Do not `set` an id you also `scope`. Implement it to keep state elsewhere |
| `useStateStore()` | The nearest store |
| `useControlStateStore(key)` | A scope of the nearest store, read at mount |
| `<StateProvider store={store}>` | Another store for a part of the app |

## In a PCF

The host keeps the state of a PCF while its form or page is open. `PcfReactEntry` hands it to the controls and gives it back by itself, so a `stateKey` is all you add (`talxis-frontend-pcf.md`). In a PCF of your own without it: build the `StateStore` over the `state` argument of `init`, and in `destroy` first unmount React, then call `context.mode.setControlState(state)`.
