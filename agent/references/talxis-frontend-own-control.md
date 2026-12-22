# A control the library does not have

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers building a control of your own, such as a kanban board or a day planner, that looks and behaves like the library's.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

Read this when no control of the library shows records the way you need: a board, a planner, a gallery, tiles. To change a control the library has, read `talxis-frontend-extending.md`; for an editor of one value, `talxis-frontend-fields.md` ("Your own field control"); for the page around the controls, `talxis-frontend-design.md`.

## Draw records your own way: a kanban board

A plain React component inside `DatasetControl.Body` is enough. The `DatasetControl` around it loads the records and brings quick find, views, paging, the ribbon and messages. Here cards move by drag and by menu, a refused move goes back and says why, and the title opens the record in a form.

```tsx
import React from 'react'
import ReactDOM from 'react-dom'
import { IconButton, Link, mergeStyles, mergeStyleSets, PanelType, type IButton } from '@fluentui/react'
import {
    App, Card, DatasetControl, defineLabels, Field, Form, getSelectedOptions, LoadingOverlay, Panel, useDataProviderEvents,
    useDatasetControl, useLabels, useSurfaceMenuProps, useTheme, type ITheme,
} from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, MemoryDataProvider, type IRecord } from '@talxis/frontend/data'

const BOARD_LABELS = defineLabels({
    'board.moveTo': 'Move to another lane',
    'board.notSet': 'Not set',
    'board.moveFailed': '{{ name }} was not moved. {{ reason }}',
})

const getBoardStyles = (theme: ITheme) => mergeStyleSets({
    board: { position: 'relative', display: 'flex', flexGrow: 1, minHeight: 0 },
    lanes: { display: 'flex', flexGrow: 1, gap: 12, overflowX: 'auto' },
    lane: { flex: '1 0 240px', display: 'flex', flexDirection: 'column', minHeight: 0, borderRadius: 8, backgroundColor: theme.palette.neutralLighterAlt },
    dropLane: { outline: `2px solid ${theme.palette.themePrimary}`, outlineOffset: -2 },
    laneHeader: { display: 'flex', alignItems: 'center', gap: 8, padding: '12px 12px 4px', color: theme.semanticColors.bodySubtext },
    cards: { display: 'flex', flexDirection: 'column', gap: 8, flexGrow: 1, padding: 8, overflowY: 'auto' },
    card: { flexShrink: 0 },
})

//a message's text is HTML
const escapeHtml = (text: string) => text.replace(/[&<>"']/g, character => `&#${character.charCodeAt(0)};`)

interface ILane {
    value: number | null
    label: string
    color?: string
}

interface IBoardCardProps {
    record: IRecord
    lanes: ILane[]
    laneColumn: string
    cardColumns: string[]
    className: string
    hasFocus: boolean
    onOpen: () => void
    onMove: (value: number | null) => void
}

const BoardCard = (props: IBoardCardProps) => {
    const { record, onMove } = props
    const labels = useLabels(BOARD_LABELS)
    const menuButtonRef = React.useRef<IButton>(null)
    const canMove = !record.getField(props.laneColumn).isDisabled()
    const menuProps = useSurfaceMenuProps({
        items: props.lanes.map(lane => ({ key: `${lane.value}`, text: lane.label, onClick: () => onMove(lane.value) })),
    })

    //a moved card is a new element in its new lane
    React.useEffect(() => {
        if (props.hasFocus) {
            menuButtonRef.current?.focus()
        }
    }, [])

    return <Card.Root className={props.className} components={{
        onRender: rootProps => <div {...rootProps} draggable={canMove} onDragStart={event => event.dataTransfer.setData('text/plain', record.getRecordId())} />,
    }}>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title><Link onClick={props.onOpen}>{record.getNamedReference().name}</Link></Card.Title>
            </Card.Header.Start>
            <Card.Header.End>
                <IconButton componentRef={menuButtonRef} iconProps={{ iconName: 'More' }} onRenderMenuIcon={() => null} menuProps={menuProps}
                    disabled={!canMove} title={labels.get('board.moveTo')} ariaLabel={labels.get('board.moveTo')} />
            </Card.Header.End>
        </Card.Header>
        <Card.Body>
            <Field.List>
                {props.cardColumns.map(name => <Field.Value key={name} label={record.getField(name).getColumn().displayName ?? name}>{record.getFormattedValue(name)}</Field.Value>)}
            </Field.List>
        </Card.Body>
    </Card.Root>
}

export interface IBoardProps {
    /** An option set column; each of its options is a lane. */
    laneColumn: string
    cardColumns: string[]
    onOpen: (record: IRecord) => void
}

export const Board = (props: IBoardProps) => {
    const { laneColumn } = props
    const control = useDatasetControl()
    const provider = useDataProviderEvents(['onLoading', 'onNewDataLoaded', 'onRecordColumnValueChanged', 'onAfterRecordSaved', 'onAfterRecordsDeleted'])
    const labels = useLabels(BOARD_LABELS)
    const theme = useTheme()
    const styles = React.useMemo(() => getBoardStyles(theme), [theme])
    const [dropValue, setDropValue] = React.useState<number | null>()
    const [movedId, setMovedId] = React.useState<string>()

    const column = provider.getColumnsMap()[laneColumn]
    const getLaneValue = (record: IRecord) => getSelectedOptions(record.getValue(laneColumn), column)[0]?.value ?? null
    const records = provider.getRecords()
    const lanes: ILane[] = (column.metadata?.OptionSet ?? []).map(option => ({ value: option.Value, label: option.Label, color: option.Color }))
    if (records.some(record => getLaneValue(record) === null)) {
        lanes.unshift({ value: null, label: labels.get('board.notSet') })
    }

    const move = async (record: IRecord, value: number | null) => {
        if (getLaneValue(record) === value) {
            return
        }
        const messageId = 'board-move'
        control.notifications.remove(messageId)
        setMovedId(record.getRecordId())
        record.setValue(laneColumn, value)
        const result = await record.save()
        if (result.success) {
            return
        }
        record.clearChanges()
        const reason = result.errors?.map(error => error.message).join(' ') ?? ''
        control.notifications.add({
            id: messageId,
            level: 'ERROR',
            text: escapeHtml(labels.get('board.moveFailed', { name: record.getNamedReference().name, reason })),
            onDismiss: () => control.notifications.remove(messageId),
        })
    }

    const onDrop = (event: React.DragEvent, value: number | null) => {
        event.preventDefault()
        setDropValue(undefined)
        const record = provider.getRecordsMap()[event.dataTransfer.getData('text/plain')]
        if (record) {
            move(record, value)
        }
    }

    return <div className={styles.board}>
        <div className={styles.lanes}>
            {lanes.map(lane => {
                const laneRecords = records.filter(record => getLaneValue(record) === lane.value)
                return <section key={`${lane.value}`} aria-label={lane.label} className={dropValue === lane.value ? `${styles.lane} ${styles.dropLane}` : styles.lane}
                    onDragOver={event => { event.preventDefault(); setDropValue(lane.value) }}
                    onDragLeave={() => setDropValue(undefined)}
                    onDrop={event => onDrop(event, lane.value)}>
                    <div className={styles.laneHeader}><Field.OptionSet label={lane.label} color={lane.color} /> {laneRecords.length}</div>
                    <div className={styles.cards}>
                        {laneRecords.map(record => <BoardCard key={record.getRecordId()} record={record} lanes={lanes} laneColumn={laneColumn}
                            cardColumns={props.cardColumns} className={styles.card} hasFocus={record.getRecordId() === movedId}
                            onOpen={() => props.onOpen(record)} onMove={value => { move(record, value) }} />)}
                    </div>
                </section>
            })}
        </div>
        <LoadingOverlay.Root isLoading={provider.isLoading()} />
    </div>
}

const PAGE_CLASS = mergeStyles({ height: '100vh' })

const Deals = () => {
    const [opened, setOpened] = React.useState<IRecord>()
    const onLoad = async () => ({
        provider: new MemoryDataProvider({
            dataSource: [
                { dealid: 'd1', name: 'Contoso: CRM rollout', stage: 1, value: 48000, closedate: '2026-03-15' },
                { dealid: 'd2', name: 'Fabrikam: support plan', stage: 2, value: 12500, closedate: '2026-04-02' },
            ],
            metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal', QuickFindColumns: ['name'] },
            columns: [
                { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
                {
                    name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, metadata: {
                        OptionSet: [{ Value: 1, Label: 'Lead', Color: '#8764b8' }, { Value: 2, Label: 'Proposal', Color: '#c19c00' }, { Value: 3, Label: 'Won', Color: '#107c10' }],
                    },
                },
                { name: 'value', displayName: 'Value', dataType: DataTypes.Currency },
                { name: 'closedate', displayName: 'Closes', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
            ],
        }),
    })
    const close = () => {
        opened?.clearChanges()
        setOpened(undefined)
    }

    return <>
        <DatasetControl.Root onLoad={onLoad} height='100%'>
            <DatasetControl.Header>
                <DatasetControl.Header.End><DatasetControl.QuickFind /></DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Notifications />
            <DatasetControl.Body>
                <DatasetControl.EmptyState>
                    <Board laneColumn='stage' cardColumns={['value', 'closedate']} onOpen={setOpened} />
                </DatasetControl.EmptyState>
            </DatasetControl.Body>
        </DatasetControl.Root>
        {opened && <Panel isOpen type={PanelType.medium} headerText={opened.getNamedReference().name} onDismiss={close}>
            <Form.Root onLoad={async () => ({ record: opened })}>
                <Form.Ribbon />
                <Form.Notifications />
                <Form.Section layout={{ lg: 1 }}>
                    {['name', 'value', 'closedate'].map(name => <Form.Field key={name} name={name}><Form.Cell><Form.Control /></Form.Cell></Form.Field>)}
                </Form.Section>
            </Form.Root>
        </Panel>}
    </>
}

ReactDOM.render(<App className={PAGE_CLASS}><Deals /></App>, document.getElementById('root'))
```

What to keep in one of your own:

- **Read** `provider.getRecords()` on every draw; never copy records into state. `record.getValue(name)` is the value (`talxis-frontend-records.md` has the shapes), `record.getFormattedValue(name)` its text.
- **Redraw** with `useDataProviderEvents([...])`. The five events above cover search, paging, refresh, edits, saves and deletes.
- **`getRecords()` is the current page.** A `MemoryDataProvider` loads everything by default; over a server set a page size that fits the board, or add `<DatasetControl.Pagination />` in a footer.
- **Save** with `setValue` and `await record.save()`. A refused save does not throw: it resolves with `success: false` and `errors`, and the value stays unsaved. Put it back with `clearChanges()` (every unsaved value of the record) and show the reason. To save by a button instead, leave out `save()` and put `<DatasetControl.Ribbon enableSave enableDiscard />` in the header.
- **Messages** show only where a `<DatasetControl.Notifications />` stands. Several with different `id`s fold into one line the user has to open.
- **Locked records:** `record.getField(name).isDisabled()` is `true` for an inactive record, a column that cannot be updated or a disabled expression.
- **A card that opens on a click** also gets the clicks of its menu: act only when `event.currentTarget.contains(event.target)`.
- **Open a record** in a `Form` over the same `IRecord`: the board follows its edits and saves. `provider.openDatasetItem(record.getNamedReference())` opens the host's own form in a PCF; over a `MemoryDataProvider` it opens nothing.
- **Keyboard.** Whatever dragging does needs a second way: here a menu. The title is a `Link`, so Tab and Enter work. Focus the moved card; its old element is gone.
- **Dragging** with the browser's own events needs no package, but does not work by touch. `dataTransfer.getData` is empty until the drop: keep the dragged record in state when a lane must refuse it on hover.
- **Colours** come from `useTheme()` and `Field.OptionSet` (`talxis-frontend-theming.md`), **texts** from `defineLabels` (`talxis-frontend-localization.md`), **heights** from flex: `flexGrow: 1; minHeight: 0` on every box down to the one that scrolls.

## Place records by time: a day planner

The same component with another layout: a box per hour, and each record placed by its start and end. A date value is a `Date`, and is set as one. This draws one column; draw one per day, person or room.

```tsx
const FIRST_HOUR = 7
const LAST_HOUR = 19
const HOUR_HEIGHT = 48

const getDayStyles = (theme: ITheme) => mergeStyleSets({
    day: { position: 'relative', flex: '1 0 200px' },
    hour: { height: HOUR_HEIGHT, boxSizing: 'border-box', borderTop: `1px solid ${theme.semanticColors.bodyDivider}`, color: theme.semanticColors.bodySubtext },
    visit: { position: 'absolute', left: 64, right: 8, boxSizing: 'border-box', overflow: 'hidden', padding: 4, borderRadius: 4, cursor: 'grab' },
})

const Day = (props: { date: Date; onMove: (record: IRecord, start: Date, end: Date) => void }) => {
    const provider = useDataProviderEvents(['onNewDataLoaded', 'onRecordColumnValueChanged', 'onAfterRecordSaved', 'onAfterRecordsDeleted'])
    const { formatting } = usePcfContext()
    const theme = useTheme()
    const styles = React.useMemo(() => getDayStyles(theme), [theme])
    const tint = getTintColors(theme.palette.themePrimary, theme)
    const getTop = (time: Date) => (time.getHours() - FIRST_HOUR + time.getMinutes() / 60) * HOUR_HEIGHT
    const getTime = (hour: number, minutes = 0) => new Date(props.date.getFullYear(), props.date.getMonth(), props.date.getDate(), hour, minutes)
    //formatTime and formatDateShort both write the date too
    const getHourText = (hour: number) => getTime(hour).toLocaleTimeString(formatting.formatInfoCultureName, { hour: 'numeric', minute: '2-digit' })

    const onDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault()
        const { id, offset } = JSON.parse(event.dataTransfer.getData('text/plain'))
        const record = provider.getRecordsMap()[id]
        const top = event.clientY - event.currentTarget.getBoundingClientRect().top - offset
        //to the nearest quarter of an hour
        const start = getTime(FIRST_HOUR, Math.round(top / HOUR_HEIGHT * 4) * 15)
        const length = record.getValue('end').getTime() - record.getValue('start').getTime()
        props.onMove(record, start, new Date(start.getTime() + length))
    }
    const onDragStart = (event: React.DragEvent, record: IRecord) => event.dataTransfer.setData('text/plain',
        JSON.stringify({ id: record.getRecordId(), offset: event.clientY - event.currentTarget.getBoundingClientRect().top }))

    return <div className={styles.day} onDragOver={event => event.preventDefault()} onDrop={onDrop}>
        {Array.from({ length: LAST_HOUR - FIRST_HOUR }, (_, index) => <div key={index} className={styles.hour}>{getHourText(FIRST_HOUR + index)}</div>)}
        {provider.getRecords().filter(record => record.getValue('start')?.toDateString() === props.date.toDateString()).map(record => {
            const top = getTop(record.getValue('start'))
            return <div key={record.getRecordId()} className={styles.visit} draggable onDragStart={event => onDragStart(event, record)}
                style={{ top, height: getTop(record.getValue('end')) - top, background: tint.background, color: tint.text }}>
                {record.getNamedReference().name}
            </div>
        })}
    </div>
}
```

`onMove` is the board's `move` with two `setValue` calls before the one `save()`. Give the visits a `Link` and a way to move them by keyboard, as on the board. Records that overlap need a column each: sort by start, and give each the first column free by then.

## Load data of your own, with a spinner, Try again and a reload

When the control needs more than the provider's records, or code outside must reach it, give it a **runtime**: a class with the state and the logic, drawn in a `RuntimeHost`. The host shows a spinner while `onInit` runs, the error with **Try again** when it throws, an overlay while `execute` runs and a dialog when that fails. Here the board also loads how many cards a lane takes. `BoardLanes` stands for the board above, with `move` handed in as a prop.

```tsx
import { mergeStyles } from '@fluentui/react'
import {
    HookRegistry, Runtime, RuntimeHost, useDatasetControl, useEventEmitter, useLatest, useProvideService, useRerender, useRuntime,
    type IEventSubscriber, type IHookPoint, type IRuntime,
} from '@talxis/frontend'
import { EventEmitter, type IRecord } from '@talxis/frontend/data'

type Limits = Record<number, number>

/** Set `refusal` to keep the card where it is. */
export type BoardMoveHook = (request: { refusal?: string }, parameters: { record: IRecord; value: number }) => void

export interface IBoardEvents {
    onLimitsChanged: () => void
}

export interface IBoard extends IRuntime {
    readonly events: IEventSubscriber<IBoardEvents>
    readonly hooks: { readonly move: IHookPoint<BoardMoveHook> }
    getLimits(): Limits
    move(record: IRecord, value: number): Promise<void>
    reload(): Promise<void>
}

export interface IBoardProps {
    laneColumn: string
    /** Loads the most cards each lane takes. */
    onLoad: () => Promise<Limits>
    onSetup?: (board: IBoard) => void
}

declare module '@talxis/frontend' {
    interface IDatasetControlControlMap { board: IBoard }
}

class BoardRuntime extends Runtime implements IBoard {
    public readonly events = new EventEmitter<IBoardEvents>()
    public readonly hooks = { move: new HookRegistry<BoardMoveHook>() }
    private _getProps: () => IBoardProps
    private _limits: Limits = {}

    constructor(parameters: { getProps: () => IBoardProps }) {
        super()
        this._getProps = parameters.getProps
    }

    public getLimits(): Limits {
        return this._limits
    }

    public async move(record: IRecord, value: number): Promise<void> {
        await this.execute(async () => {
            const request: { refusal?: string } = {}
            this.hooks.move.apply(request, { record, value })
            if (request.refusal) {
                throw new Error(request.refusal)
            }
            record.setValue(this._getProps().laneColumn, value)
            const result = await record.save()
            if (!result.success) {
                record.clearChanges()
                throw new Error(result.errors?.map(error => error.message).join('\n'))
            }
        }, { loading: { show: false }, error: { title: 'The card was not moved.', rethrow: false } })
    }

    public async reload(): Promise<void> {
        await this.execute(async () => {
            this._limits = await this._getProps().onLoad()
            this.events.dispatchEvent('onLimitsChanged')
        }, { error: { title: 'The limits were not loaded.', rethrow: false } })
    }

    //a throw here draws the error with Try again
    protected async onInit(): Promise<void> {
        this._limits = await this._getProps().onLoad()
    }

    protected onDestroy(): void {
        this.events.clearEventListeners()
    }
}

const FILL_CLASS = mergeStyles({ display: 'flex', flexDirection: 'column', flexGrow: 1, minHeight: 0 })

export const Board = (props: IBoardProps) => {
    const propsRef = useLatest(props)
    return <RuntimeHost.Root createRuntime={() => new BoardRuntime({ getProps: () => propsRef.current })} className={FILL_CLASS}
        onSetup={board => propsRef.current.onSetup?.(board)}>
        <BoardMount {...props} />
    </RuntimeHost.Root>
}

//drawn once onInit has finished
const BoardMount = (props: IBoardProps) => {
    const board = useRuntime<BoardRuntime>()
    const { rerender } = useRerender()
    useProvideService(useDatasetControl().controls, 'board', board)
    useEventEmitter<IBoardEvents>(board.events, 'onLimitsChanged', rerender)
    return <BoardLanes laneColumn={props.laneColumn} limits={board.getLimits()} onMove={(record: IRecord, value: number) => board.move(record, value)} />
}
```

- `onSetup` runs with each new runtime before `onInit`. **Try again** and `lifecycle.remount()` make a new runtime, so keep references from `onSetup`, not from an effect that ran once.
- `createRuntime` is called once per mount. Read props through a getter, as above; what must change what is loaded calls `board.reload()`, or remounts with a `key`.
- A new runtime starts empty. Keep what the user picked in the store of `useControlStateStore(stateKey)`, read above the host and handed to the constructor (`talxis-frontend-state.md`).
- `useProvideService(control.controls, 'board', board)` lets a module reach the board: `control.controls.observe('board', board => ...)`. The page reaches it through `onSetup`.
- The host's box has `position: relative` and no height: give it a `className` that fills.

| `RuntimeHost.Root` prop | Does |
|---|---|
| `onSetup`, `onReady` | Handed the runtime: before `onInit`; once everything it draws is ready |
| `children` | Drawn after `onInit`; read the runtime with `useRuntime<T>()`, which returns the **nearest** host's |
| `components.container` | `onRender(divProps)` |
| `components.placeholder` | While `onInit` runs: `onRender(divProps)`, `onRenderSpinner()`, `onRenderText({ text })` |
| `components.mountError` | When `onInit` or the drawing threw: `onRender({ title, details?, onOpenDetails?, onRetry? })` |
| `components.loadingOverlay` | The same three slots as `placeholder` |
| `components.executeError` | `onRender({ failures: { title, error }[], onDismiss(failure) })`; by default a dialog, outside Power Apps the browser's `alert` |

| `Runtime` member | Does |
|---|---|
| `onInit()`, `onDestroy()` | Yours to write: load, and release timers and listeners |
| `getModules()` | Override to load modules before `onInit` (below) |
| `execute(operation, parameters?)` | Runs it under the overlay and reports a throw once. `loading: { show?, message? }`, `error: { title?, rethrow? }`. It **rethrows** unless `rethrow: false`, which resolves `undefined` |
| `loading.show(message?)` | Shows the overlay, returns the function that hides it |
| `notifications` | `add({ text, level: 'ERROR' \| 'WARNING' \| 'INFO' \| 'SUCCESS', id?, onDismiss? })` returns its remover, `remove(id)`, `getMessages()`. `text` is HTML; a message with the same `id` is replaced; `onDismiss` adds the close button. Drawn by `<RuntimeHost.NotificationBar />` inside the host |
| `lifecycle` | `getStatus()` (`initializing`, `rendering`, `ready`, `failed`, `destroyed`), `getError()`, `isDestroyed()`, `remount()`, `waitUntil(promise)` (holds back `ready`; only before it), `events` (`onStatusChanged`, `onDestroyed`) |

## Let others change your control

- **Look:** a `components` prop of slots. A slot gets everything it needs to draw, and what is left out keeps its default:

```tsx
export interface IBoardComponents {
    onRenderCardTitle: (props: { text: string; onOpen: () => void }) => JSX.Element | null
}

const DEFAULT_COMPONENTS: IBoardComponents = {
    onRenderCardTitle: props => <Card.Title><Link onClick={props.onOpen}>{props.text}</Link></Card.Title>,
}

const CardTop = (props: { record: IRecord; onOpen: () => void; components?: Partial<IBoardComponents> }) => {
    const components = { ...DEFAULT_COMPONENTS, ...props.components }
    return <Card.Header.Start>{components.onRenderCardTitle({ text: props.record.getNamedReference().name, onOpen: props.onOpen })}</Card.Header.Start>
}
```

- **Behaviour:** a `HookRegistry` on the runtime, typed `IHookPoint` in its interface, as `hooks.move` above.
- **Optional features:** a `modules` prop. Declare a map `interface IBoardModuleMap { ... }`, extend `Runtime<IBoardModuleMap, IBoard>`, return the prop from `getModules()`, and type a module as `IRuntimeModule<IBoardModuleMap, 'name', IBoard>`. Its instance is on `board.modules`. How modules behave: `talxis-frontend-extending.md` ("Modules").

## Building blocks

All come from `@talxis/frontend` and draw in the theme. Where there is a `.Root`, draw that; the other members are the defaults of its slots, replaced through `components`.

| Card and values | Props |
|---|---|
| `Card.Root`, `Card.Header` (`.Start`, `.End`), `Card.Body`, `Card.Footer` (`.Start`, `.End`) | `children`, `className`, `components: { onRender(divProps) }` and nothing else: `onClick`, `style`, `role` or `draggable` go on the element in `onRender`, as above |
| `Card.Title` | The same and `nowrap` (one line with an ellipsis) |
| `Field.List` | `children`: the rows below, one under another |
| `Field.Value` | `label`, `iconName?`, `children`: a label and its value, read-only |
| `Field.OptionSet` | `label`, `color?`, `className?`: the tag the grid draws options as |
| `Field.DateRange` | `range`, `duration?`, both texts you format |
| `Field.Progress` | `percent` (0 to 100), `text`, `color?` |

| Loading, empty, failed | Props |
|---|---|
| `LoadingBoundary.Root` | `isLoading`, `children`: a spinner **instead of** the children, which unmount |
| `LoadingOverlay.Root` | `isLoading`, `message?`: covers the nearest box with `position: relative` |
| `Shimmer`, `Spinner` | Fluent's props |
| `DatasetControl.EmptyState` | `children`: shows "No records found." instead of them while the provider has none |
| `DatasetControl.Ui.EmptyState` | `message`, `className?`: the same look with your text, anywhere |
| `ErrorState.Root` | `title` (the message under "Something went wrong"), `details?`, `onRetry?`, `onOpenDetails?({ title, details })`: fills the place of what failed |
| `ErrorMessageBar.Root` | The same props, as a bar |
| `ErrorBoundary` | `fallback(error)`, `children`: catches what they throw while drawing; `fallback={error => <ErrorState.Root {...error} />}`. Inside it `useErrorBoundary().showError(error)` shows an error from an async callback |
| `NotificationMessageBar.Root` | `messages: { text, level, id?, onDismiss? }[]`; two or more fold into one bar |

| Opened over the page, and inputs | Props |
|---|---|
| `Panel`, `Dialog`, `Callout`, `ContextualMenu`, `TooltipHost` | Fluent's |
| `ComboBox`, `DatePicker`, `TimePicker`, `TagPicker` | Fluent's |
| `useSurfaceMenuProps(menuProps)` | For the `menuProps` of a Fluent button |
| `CommandBar` | Fluent's and `align: 'start' \| 'end'`; for commands that load or run, `talxis-frontend-ribbon.md` |
| `MenuButton` | `text`, `iconName?`, `groups: { key, title?, commands: { key, text, onExecute }[] }[]`, `selectedKey?` |

## Pitfalls

- **Redrawing on `onRecordLoaded` overflows the stack.** It fires for each record while a page is still loading, and `getRecords()` called from it starts over. Use `onNewDataLoaded`.
- **Rows that only need other cells are a grid:** keep its sorting, editing and keyboard, and change the cell (`talxis-frontend-grid-customize.md`).
