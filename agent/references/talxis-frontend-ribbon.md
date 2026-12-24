# Ribbon and CommandBar: buttons for actions

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers command bars: `DatasetControl.Ribbon`, `Ribbon.Root`, their commands and hooks, and the plain `CommandBar`.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

A ribbon is a row of commands. It disables a command while it runs, shows a failure in a dialog, and moves what does not fit into a "..." menu. Read this file to add buttons to a list, a page or a form. Commands inside the rows of a grid are in `talxis-frontend-grid-customize.md`; the list around the ribbon is in `talxis-frontend-dataset-control.md`.

| You need | Use |
|---|---|
| Commands on a list: new, delete, act on the selection | `DatasetControl.Ribbon` |
| Commands on a page or a panel, loaded or run on a server | `Ribbon.Root` |
| Save on a form | `Form.Ribbon` (`talxis-frontend-form.md`) |
| A few buttons with nothing to load and no failures to show | `CommandBar`, or Fluent buttons |

## Commands on a list

```tsx
import ReactDOM from 'react-dom'
import { App, createRowSelectionModule, DatasetControl, Grid, useDataProvider, usePcfContext } from '@talxis/frontend'
import type { IRibbonCommand } from '@talxis/frontend'
import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'

const PAID = 2

const invoices = [
    { invoiceid: 'i1', number: 'INV-001', customer: 'Contoso', status: 1 },
    { invoiceid: 'i2', number: 'INV-002', customer: 'Fabrikam', status: 1 },
    { invoiceid: 'i3', number: 'INV-003', customer: 'Northwind', status: 2 },
]

const loadInvoices = async () => ({
    provider: new MemoryDataProvider({
        dataSource: invoices,
        metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice' },
        columns: [
            { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText },
            { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText },
            { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: [
                { Value: 1, Label: 'Open', Color: '#c19c00' },
                { Value: 2, Label: 'Paid', Color: '#107c10' },
            ] } },
        ],
    }),
})

const InvoicesRibbon = () => {
    const provider = useDataProvider()
    const { navigation } = usePcfContext()

    const markPaid = async (ids: string[]) => {
        const records = ids.map(id => provider.getRecordsMap()[id])
        records.forEach(record => record.setValue('status', PAID))
        const results = await provider.save(records)
        const errors = results.flatMap(result => result.errors ?? []).map(error => error.message)
        if (errors.length > 0) {
            //a save never throws by itself
            throw new Error(errors.join('\n'))
        }
    }

    //runs again on every change of the selection
    const onLoad = (): IRibbonCommand[] => {
        const ids = provider.getSelectedRecordIds().filter(id => provider.getRecordsMap()[id])
        return [
            { id: 'markPaid', label: ids.length > 1 ? `Mark ${ids.length} as paid` : 'Mark as paid', icon: { name: 'Completed' }, disabled: ids.length === 0, onExecute: () => markPaid(ids) },
            { id: 'export', label: 'Export', icon: { name: 'Download' }, commands: [
                { id: 'exportCsv', label: 'As CSV', onExecute: () => navigation.openAlertDialog({ text: 'Exported.' }) },
                { id: 'exportPdf', label: 'As PDF', onExecute: () => navigation.openAlertDialog({ text: 'Exported.' }) },
            ] },
        ]
    }

    return <DatasetControl.Ribbon onLoad={onLoad} />
}

const gridModules = [createRowSelectionModule({ mode: 'multiple' })]

const Invoices = () => <DatasetControl.Root onLoad={loadInvoices} height='400px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <InvoicesRibbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={gridModules} />
    </DatasetControl.Body>
</DatasetControl.Root>

ReactDOM.render(<App><Invoices /></App>, document.getElementById('root'))
```

- `DatasetControl.Ribbon` takes the props of `Ribbon.Root` except `onSetup` and `align`: it is aligned to the side of the header it is in.
- It adds its own commands first: **Save** and **Discard changes** while something is unsaved, then **Refresh**. Turn them off with `enableSave={false}`, `enableDiscard={false}`, `enableRefresh={false}`. In a list nobody edits they never show up, so leave them on.
- It runs `onLoad` again when the selection changes and when the list becomes unsaved or saved. After anything else your commands depend on, call `control.ribbon.reload()` (`useDatasetControl().ribbon`).
- It is disabled while the list loads.
- Deleting with a question first, and opening a form for a new record: `talxis-frontend-dataset-control.md`, "Act on the selected records" and "Open a record in a side panel".

## Commands on a page

```tsx
import { useEffect, useRef } from 'react'
import { Ribbon } from '@talxis/frontend'
import type { IRibbon, IRibbonCommand } from '@talxis/frontend'

interface IInvoiceRibbonProps {
    isSent: boolean
    onSend: () => Promise<void>
    onRemind: () => Promise<void>
}

export const InvoiceRibbon = (props: IInvoiceRibbonProps) => {
    const ribbonRef = useRef<IRibbon>()

    useEffect(() => {
        ribbonRef.current?.reload()
    }, [props.isSent])

    const onLoad = (): IRibbonCommand[] => props.isSent
        ? [{ id: 'remind', label: 'Send reminder', icon: { name: 'Mail' }, onExecute: props.onRemind }]
        : [{ id: 'send', label: 'Send', icon: { name: 'Send' }, onExecute: props.onSend }]

    return <Ribbon.Root onLoad={onLoad} onSetup={ribbon => { ribbonRef.current = ribbon }} />
}
```

**A new `onLoad` function does not reload the ribbon.** It is called at mount and on `reload()`, so reload when something it reads has changed. `onLoad` may be async; a shimmer shows until the first commands are there.

| Prop | Notes |
|---|---|
| `onLoad(ribbon)` | Returns the commands. Must be there at mount |
| `align` | `'start'` (default) or `'end'` |
| `disabled` | Disables every command |
| `className` | On the ribbon's box |
| `onSetup(ribbon)`, `onReady(ribbon)` | Each mount's ribbon, before its first load and after it is drawn |
| `components` | Slots, below |

## Describe a command

| Key | Notes |
|---|---|
| `id` | Required and unique. Two commands with the same `id` are disabled together while one runs |
| `label` | Required. Also names an icon-only command for screen readers and in the "..." menu |
| `onExecute` | May be async. The command is disabled until it settles |
| `commands` | Makes it a menu instead; menus can nest |
| `icon` | `{ name }` a Fluent icon, or `{ url }` an image. `only: true` leaves the label out on the bar |
| `tooltip`, `disabled` | |

- Put the most used command first and keep it to about five; group the rest in a menu.
- Prefer `disabled` over leaving a command out, so that the bar does not jump on every selection.
- A command has no colour. A red **Delete** needs the `commandBar` slot, below.

## When something fails

| Fails | The user sees |
|---|---|
| `onExecute` throws or rejects | The error dialog "The action could not be completed." with the error's message. The command is enabled again |
| `onLoad` at first | An error bar with **Details** and **Try again** in place of the commands |
| `onLoad` on a later `reload()` | The error dialog; the old commands stay |

So let errors out of `onExecute`; do not catch them to show a message yourself. Throw an `Error` whose message the user understands. In a React app the dialog is the browser's `alert` until you follow `talxis-frontend-app.md`, "Dialogs in the app's theme".

## Change commands you did not write

`hooks.commands` runs after `onLoad`, on every load. Change the array in place. On a list add the hook to `control.ribbon`, which is there from `onSetup` on; it sees the built-in commands too:

```tsx
const onSetup = (control: IDatasetControl) => {
    control.ribbon.hooks.commands.add(commands => {
        const refresh = commands.find(command => command.id === DATASET_CONTROL_RIBBON_COMMAND_IDS.refresh)
        if (refresh) {
            refresh.icon = { name: 'Sync', only: true }
        }
        commands.push({ id: 'help', label: 'Help', icon: { name: 'Help' }, onExecute: () => { window.open('/help') } })
    })
}
```

- The built-in ids are `save`, `discard` and `refresh`. To remove a command, `splice` it out of the array.
- On `Ribbon.Root` use `ribbon.hooks.commands` in `onSetup`. A hook added later works from the next `reload()`.
- `add` returns the function that removes the hook. A second argument orders hooks: a higher number runs later, `0` by default.

## Use the ribbon from code

| `IRibbon`, from `onSetup` | |
|---|---|
| `reload()` | Loads the commands again; does nothing before the first load is done or after it failed |
| `getCommands()` | The current commands; `undefined` before the first load |
| `isRunning(id)` | Whether a command runs |
| `events` | `onCommandsChanged()`, `onBeforeExecute(command)`, `onAfterExecute(command)`, which also fires after a failure |

`DatasetControl` has the smaller `control.ribbon`: `reload()`, `hooks.commands`, and `services.observe('ribbon', ribbon => …)` for the drawn `IRibbon`.

## Change how it looks

| Slot in `components` | Draws |
|---|---|
| `commandBar.onRender({ className, commands, align, imageIconClassName })` | The bar. Default: `Ribbon.Ui.CommandBar.Commands` |
| `shimmer.onRender({ className, width, isLoading })` | The placeholder before the first load. Default: `Ribbon.Ui.Shimmer.Bar` |
| `mountError.onRender({ title, details?, onOpenDetails?, onRetry? })` | A failed first load |
| `executeError.onRender({ failures, onDismiss })` | Failed commands. `failures`: `{ title, error }[]` |
| `container.onRender(div props)`, `loadingOverlay` | The box; the cover while `ribbon.loading` is shown |

The commands a slot gets are `IUiCommand`s: `key` (the `id`), `text`, `title`, `iconName`, `iconOnly`, `disabled`, `destructive`, `commands`, `onExecute`. A red Delete, and Save kept out of the "..." menu:

```tsx
const withDestructive = (command: IUiCommand): IUiCommand => command.key === 'delete' ? { ...command, destructive: true } : command

const components: IRibbonComponents = {
    commandBar: {
        onRender: props => {
            const toItem = (command: IUiCommand) => toCommandBarItem(withDestructive(command), props.imageIconClassName)
            return <CommandBar
                className={props.className}
                align={props.align}
                items={props.commands.filter(command => command.key !== 'save').map(toItem)}
                farItems={props.commands.filter(command => command.key === 'save').map(toItem)} />
        },
    },
}
```

Pass it as `<DatasetControl.Ribbon components={components} />`. For a red command alone, draw `<Ribbon.Ui.CommandBar.Commands {...props} commands={props.commands.map(withDestructive)} />` instead.

## Buttons without a ribbon behind them

`CommandBar` is Fluent v8's `CommandBar` (`items`, `farItems`, `overflowItems`) with `align`, menus in the app's theme, and a fold that follows its own box. Use it instead of Fluent's.

```tsx
const ViewSettings = (props: { isList: boolean; onChange: (isList: boolean) => void }) => <CommandBar align='end' items={[
    { key: 'list', text: 'List', iconProps: { iconName: 'BulletedList' }, checked: props.isList, onClick: () => props.onChange(true) },
    { key: 'cards', text: 'Cards', iconProps: { iconName: 'GridViewMedium' }, checked: !props.isList, onClick: () => props.onChange(false) },
]} />
```

- It draws nothing without `items`.
- In a header that turns compact it shows icons only (`talxis-frontend-design.md`). `iconOnly: false` on an item keeps its text.
- The bar has the background of the theme around it. On a coloured header wrap it in a theme: `talxis-frontend-theming.md`.
- `Ribbon.Ui.CommandBar` draws the ribbon's look from `commands: IUiCommand[]`, without loading or failures.

## Pitfalls

- **The bar takes all the width it gets.** Beside other content in a flex row give the ribbon's `className` `flex: 1, minWidth: 0`, or it folds everything into "..." or pushes its neighbours out.
- **Labels that grow on each reload:** a hook changed command objects kept outside `onLoad`. Build them inside `onLoad`.
- **A command reads old state:** its `onExecute` was built by the last `onLoad`. Read changing values when it runs, from the provider or a ref, or reload the ribbon.
