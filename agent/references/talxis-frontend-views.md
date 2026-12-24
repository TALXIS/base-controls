# Views: switch, save and edit what a list shows

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers views of a `DatasetControl`: the view switcher, users' own saved views, the default view and Edit columns.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

A view is a named set of columns, filter and sorting over the same data. Read this file when a list has more than one view, or when users choose columns or save views of their own. The list itself, its header and reloading are in `talxis-frontend-dataset-control.md`. The views of the shipped PCFs are set up as JSON: `talxis-frontend-packaged-pcf.md`.

## Views, users' own views and Edit columns

```tsx
import ReactDOM from 'react-dom'
import { App, createLocalStorageUserQueriesModule, createSortingModule, DatasetControl, Grid } from '@talxis/frontend'
import type { IDatasetControlView, IDatasetControlViewDefinition, IDatasetControlViewsStore } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, MemoryDataProvider, Operators, Type } from '@talxis/frontend/data'
import type { IColumn, IDataProvider } from '@talxis/frontend/data'

const DONE = 3

const TICKETS = [
    { ticketid: 't1', title: 'Cannot sign in', customer: 'Contoso', status: 1, opened: '2026-12-02', note: 'Reset sent' },
    { ticketid: 't2', title: 'Wrong VAT rate', customer: 'Fabrikam', status: 2, opened: '2026-12-01', note: null },
    { ticketid: 't3', title: 'Change the logo', customer: 'Northwind', status: 3, opened: '2026-11-24', note: null },
]

const TICKET_COLUMNS: IColumn[] = [
    { name: 'title', displayName: 'Ticket', dataType: DataTypes.SingleLineText, visualSizeFactor: 260 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: [
        { Value: 1, Label: 'New', Color: '#0078d4' },
        { Value: 2, Label: 'In progress', Color: '#c19c00' },
        { Value: 3, Label: 'Done', Color: '#107c10' },
    ] } },
    { name: 'opened', displayName: 'Opened', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'note', displayName: 'Note', dataType: DataTypes.SingleLineText },
]

const createTicketsProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: TICKETS,
        metadata: { PrimaryIdAttribute: 'ticketid', PrimaryNameAttribute: 'title', LogicalName: 'ticket', QuickFindColumns: ['title', 'customer'] },
    })
    //what views and Edit columns may use
    provider.hooks.availableColumns.add(columns => columns.push(...TICKET_COLUMNS))
    return provider
}

const VIEWS: IDatasetControlView[] = [
    { id: 'open', name: 'Open tickets', default: true },
    { id: 'done', name: 'Done' },
]

const filterByStatus = (provider: IDataProvider, operator: typeof Operators.Equal | typeof Operators.DoesNotEqual) => provider.setFiltering({
    filterOperator: Type.And.Value,
    conditions: [{ attributeName: 'status', conditionOperator: operator.Value, value: String(DONE) }],
})

const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    if (viewId === 'done') {
        filterByStatus(provider, Operators.Equal)
        //the filtered column has to be in the view, hidden when it says nothing
        return { columns: [{ name: 'title' }, { name: 'customer' }, { name: 'opened' }, { name: 'status', isHidden: true }] }
    }
    filterByStatus(provider, Operators.DoesNotEqual)
    provider.setSorting([{ name: 'opened', sortDirection: 0 }])
    return { columns: [{ name: 'title' }, { name: 'status' }, { name: 'opened' }] }
}

const loadTickets = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createTicketsProvider(),
    getViews: async () => VIEWS,
    getView,
})

const modules = [createLocalStorageUserQueriesModule({ storageKey: 'contoso.tickets.views' })]
const gridModules = [createSortingModule()]

const Tickets = () => <DatasetControl.Root onLoad={loadTickets} modules={modules} height='480px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher>
                <DatasetControl.UserQueries.Root />
            </DatasetControl.ViewSwitcher>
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
</DatasetControl.Root>

ReactDOM.render(<App><Tickets /></App>, document.getElementById('root'))
```

Leave out `modules` and `UserQueries.Root` when users do not save views, and `EditColumns` when the columns are fixed. `EditColumns` works without any views too.

## Describe a view

`getViews()` lists the views, `getView(viewId, provider)` prepares the one being opened. Both run on every load.

| `IDatasetControlView` | Notes |
|---|---|
| `id`, `name` | What a user kept is stored under the `id`: a changed view that should start clean needs a new one |
| `group: { id, name }` | A heading in the menu. Views without one are under "System views" |
| `default` | Opened first |
| `requested` | Opened first, ahead of `default`: for a view named in the URL |

| What `getView` returns | Notes |
|---|---|
| `columns` | Required, in order. `{ name }` is enough for an available column; add `isHidden`, `visualSizeFactor` (width in pixels), `grouping`, `aggregation` or anything of `IColumn` to change it for this view |
| `linking` | Related tables whose columns the view shows, named `alias.column` |
| `grouping: { type }` | `'nested'` (default): one level per grouped column. `'flat'`: one level per combination |
| `data` | Anything of yours, read as `useDatasetControl().getView()?.data` |
| `control`, `parameters` | For the PCF entries (`talxis-frontend-pcf-dataset.md`). `DatasetControl` ignores them and always draws the parts you placed |

- Set **filter, sorting and page size on the provider** inside `getView`; **return** the columns and linking. `provider.setColumns()` there is overwritten.
- Columns are completed from `provider.getAvailableColumns()`. `MemoryDataProvider` has none until you add them with `hooks.availableColumns`, as above. A name nobody describes is left out with a warning in the console, unless the view gives it a `dataType`.
- A column that is filtered, sorted, edited in a form or saved must be in the view. Use `isHidden: true` when it should not show. Over `MemoryDataProvider` a save even **loses** the attributes that are not columns of the open view (`talxis-frontend-data.md`).

Which view opens first: the one the user had open (kept until the list unmounts, or longer with `stateKey`) → `requested` → `default` → the user's first own view → the first view. So mark one of yours `default` when users can save views, or their first own view opens instead.

## What happens when the user switches

Switching asks about unsaved changes, then loads everything anew: `onLoad`, a new provider, `getView`, first page. Coming back to a view restores its columns, sorting, filter, search, page and selection as the user left them, and **that wins over what `getView` sets**. After you change a view in code, users with a `stateKey` keep the old columns until you change the view's `id` (`talxis-frontend-state.md`).

From code: `control.loadView(id)`, `control.getViewId()`, `control.getView()`, `control.getViews()`. `loadView` resolves without switching when the user keeps their edits. A new list of views needs `control.reload()`.

## Draw each view its own way

Give the view `data` and read it once; the body mounts anew for every view.

```tsx
interface ITicketViewData {
    ui: 'grid' | 'cards'
}

const Tickets = (props: { cards: React.ComponentType }) => {
    const Cards = props.cards
    const isCards = useDatasetControl<ITicketViewData>().getView()?.data?.ui === 'cards'
    return <>
        <DatasetControl.Header>
            <DatasetControl.Header.Start><DatasetControl.ViewSwitcher /></DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                {/* columns mean nothing to cards */}
                {!isCards && <DatasetControl.EditColumns />}
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>{isCards ? <Cards /> : <Grid.ClientSide />}</DatasetControl.Body>
    </>
}

const TicketsPage = (props: { onLoad: () => Promise<IDatasetControlViewsStore<ITicketViewData>>; cards: React.ComponentType }) => <DatasetControl.Root onLoad={props.onLoad} height='480px'>
    <Tickets cards={props.cards} />
</DatasetControl.Root>
```

`getView` then returns `{ columns, data: { ui: 'cards' } }`.

## Let users save their own views

Add a user queries module and put `<DatasetControl.UserQueries.Root />` inside the `ViewSwitcher`. The menu gets a "My views" group and:

| Command | Does |
|---|---|
| **Save changes** (on an own view only) | Writes the current columns to the view |
| **Save as new view** | Asks for a name in the browser's `prompt`, saves, opens the new view (asks about unsaved edits) |
| **Manage views** | A panel to rename and delete. Closing it reloads the list |

| Module | Keeps the views in |
|---|---|
| `createLocalStorageUserQueriesModule({ storageKey })` | This browser. One `storageKey` per list |
| `createDataverseUserQueriesModule({ entityName, table, recordId?, ownerId? })` | A Dataverse table of yours, through `window.Xrm.WebApi`. `table`: `{ name, fieldMapping: { name, layout, returnedTypeCode, isDefault?, description?, recordId? } }` |
| `createTalxisUserQueriesModule({ entityName, recordId?, ownerId? })` | The TALXIS table `talxis_userquery` |
| `createUserQueriesModule({ createStore })` | Your own store, below |

Each also takes `enableSaveAsNewView`, `enableSaveChanges`, `enableManageViews` (on) and `enableSetDefault` (off). The Dataverse ones work inside Power Apps only. Pass `ownerId`, or users see everybody's views they can read. Create the module outside the component.

### Save the sorting, filter and search too

An own view keeps the columns (order, width, hidden, grouping, totals) and the related tables. **It does not keep sorting, filter or search**; say which of them it should:

```tsx
const keepWithView = (control: IDatasetControl) => {
    const getProvider = () => control.services.find('provider')
    control.modules.observe('userQueries', userQueries => {
        userQueries.saveWithView('sorting', () => getProvider()?.getSorting(), (sorting, provider) => provider.setSorting(sorting))
        userQueries.saveWithView('filtering', () => getProvider()?.getFiltering(), (filtering, provider) => provider.setFiltering(filtering))
        userQueries.saveWithView('searchQuery', () => getProvider()?.getSearchQuery(), (query, provider) => provider.setSearchQuery(query))
    })
}
```

Pass it as `onSetup={keepWithView}`. The last function runs as the view opens, before the first page. An own view made from a filtered view of yours has no filter at all without this.

A value of your own needs its key declared first; then `saveWithView('cardSize', …)` works the same way:

```ts
declare module '@talxis/frontend' {
    interface IUserQuerySavedValueMap {
        cardSize: 'small' | 'large'
    }
}
```

### Keep views in your own API

```ts
class ApiViewsStore implements IUserQueriesStore {
    public async getViews(): Promise<IUserQueryListItem[]> {
        return request('GET', '/views')
    }

    public async getView(viewId: string): Promise<IUserQueryView> {
        return (await request('GET', `/views/${viewId}`)).view
    }

    public async createView(name: string, view: IUserQueryView): Promise<string> {
        return (await request('POST', '/views', { name, view })).id
    }

    public async updateView(viewId: string, view: IUserQueryView): Promise<void> {
        await request('PATCH', `/views/${viewId}`, { view })
    }

    //one record per view, with its name; Manage views renames and deletes them
    public createManageProvider(): IDataProvider {
        return new ApiViewsProvider()
    }
}

const modules = [createUserQueriesModule({ createStore: () => new ApiViewsStore() })]
```

`IUserQueryView` is plain data: store it as JSON. `ApiViewsProvider` is a provider with a `name` column whose `onRecordSave` renames and `onRecordsDelete` deletes (`talxis-frontend-data.md`). For a default view add `setDefaultView(viewId | undefined)`, mark that view `default` in `getViews`, and turn `enableSetDefault` on.

## Let users pick the default view

```tsx
//kept by your backend for each user
let defaultViewId = 'open'

const loadTickets = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createTicketsProvider(),
    getViews: async () => VIEWS.map((view: IDatasetControlView) => ({ ...view, default: view.id === defaultViewId })),
    getView,
    setDefaultView: async viewId => { defaultViewId = viewId },
})
```

Draw `<DatasetControl.ViewSwitcher enableSetDefault />`: every other view gets **Set as default**. Without `setDefaultView` the command still shows and fails with an error dialog. When users also have own views, turn `enableSetDefault` on in the module too; a user's own default then wins over yours.

## Edit columns

`<DatasetControl.EditColumns />` opens a panel to add, remove and reorder columns. It offers the provider's available columns, and with a Dataverse provider also those of related tables ("Column source"). **Save** asks about unsaved edits, writes the columns to the provider and reloads the list. The choice is kept for that view, as in the switching section above.

- A removed column is gone from the provider: cell colours, commands or rules that read it find nothing. Mark a column your code depends on `isPersistent: true`; removing it then only hides it.
- Hidden columns of a view stay when the user saves. Added columns go first.
- Widths and order changed in the grid itself are kept too, without this panel.
- From code: `control.editColumns.open()`, `close()`, `save()`, `isOpen()`, `getSession()` (`getColumns()`, `addColumn(column)`, `removeColumn(name)`, `moveColumn(name, targetName)`).

## Add your own commands

All three are added in `onSetup`, because each load builds the parts anew.

```tsx
const addViewCommands = (control: IDatasetControl) => {
    //under the views, collected each time the menu opens
    control.viewSwitcher.hooks.commands.add(commands => {
        commands.push({ key: 'copyLink', text: 'Copy link', iconName: 'Link', onExecute: () => copyLink(control.getViewId()) })
    })
    //at the top of the Edit columns panel
    control.editColumns.hooks.commands.add((commands, session) => {
        commands.push({ key: 'clear', text: 'Remove all', iconName: 'Clear', onExecute: () => session.getColumns().forEach(column => session.removeColumn(column.name)) })
    })
    //on each chosen column; Remove is the first one there
    control.editColumns.hooks.columnCommands.add((commands, column) => {
        if (column.name === 'title') {
            commands.splice(0, 1)
        }
    })
}
```

`control.viewSwitcher` also has `getViews()`, `getView()`, `select(id)` and `setDefault(id)`. `control.modules.find('userQueries')` has `getViews()`, `hasView(id)`, `deleteViews(ids)` and `setDefaultView(id)`.

## Pitfalls

- **`DatasetControl.UserQueries.Root` throws** without a user queries module. With the module but without the component, **Manage views** opens nothing.
- **The columns ignore the view's order:** the same column objects went into the provider's `columns` and into `availableColumns`. The provider numbers the ones it is given, so push copies: `columns.push(...COLUMNS.map(column => ({ ...column })))`.
- **An own view shows no columns:** `getAvailableColumns()` of the provider does not offer them. An own view keeps only names, so everything else has to come from there.
- **The name question is the browser's `prompt`**, also inside Power Apps. Only its text can change (`userQueries.viewName`).
- **`parameters` of a view do not come back with an own view** made from it; keep such settings with `saveWithView`.
- Texts such as "System views" and "My views" are labels: `viewSwitcher.ungroupedViewsHeader`, `userQueries.myViewsHeader` (`talxis-frontend-localization.md`).
