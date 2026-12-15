# Gantt

`TaskGantt` draws the tasks of the enclosing `TaskGrid.DatasetControl` (see `task-grid.md`) as bars on a DHTMLX Gantt timeline, row for row beside a `TaskGrid.Root`. It has a runtime of its own (`IGantt`) with services, hooks, surfaces and a theme; every feature (the DHTMLX build, bar dragging, drawing, selection, tooltip, links, markers, non-working days) is a Gantt module in `TaskGantt.Root.modules`. It comes from the main entry like the task grid; `dhtmlx-gantt` ships with the package, and the library module adds its CSS to the page.

## Imports

```ts
import type {
    IGantt, IGanttModule, IGanttModuleMap, ITaskGanttProps, IMarker, IMarkersStore, IMemoryMarker, INonWorkingDay, INonWorkingDaysStore, IMemoryNonWorkingDay,
    IGanttModuleServiceMap, IGanttSpan, IGanttZooming, IGanttTasks, IGanttSchedule, IGanttTimeline,
} from '@talxis/base-controls'
import { TaskGrid, DatasetControl, createTaskEditingModule, createMemoryDependenciesModule, Field, MemoryTable, useProvideService, TaskGantt, useGantt, useGanttService, useGanttModule, useMarker, useTaskTooltip, useLinkTooltip, createLibraryModule, createProLibraryModule, createBarDraggingModule, createTaskDrawingModule, createTaskSelectionModule, createTaskTooltipModule, createLinksModule, createMarkersModule, createMemoryMarkersModule, createNonWorkingDaysModule, createMemoryNonWorkingDaysModule, GANTT_TASK_ID_ATTRIBUTE, GANTT_LABELS, MARKERS_LABELS, NON_WORKING_DAYS_LABELS, TASK_TOOLTIP_LABELS, LINKS_LABELS } from '@talxis/base-controls'
```

## Minimal usage

```tsx
import React from 'react'
import ReactDOM from 'react-dom'
import { App, DatasetControl, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGrid, createTaskEditingModule } from '@talxis/base-controls'
import type { IColumn, IRawRecord } from '@talxis/base-controls/data'

const parent = (id: string) => [{ id: { guid: id }, etn: 'task', name: '' }]
const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: [
    { taskid: 'move', subject: 'Move office', parentid: null, stackrank: '0|100000:', statecode: 0, start: '2026-01-05', due: '2026-01-30', done: 30 },
    { taskid: 'lease', subject: 'Sign the lease', parentid: parent('move'), stackrank: '0|100000:', statecode: 0, start: '2026-01-05', due: '2026-01-09', done: 100 },
    { taskid: 'desks', subject: 'Order desks', parentid: parent('move'), stackrank: '0|200000:', statecode: 0, start: '2026-01-12', due: '2026-01-30', done: 0 },
] })

const COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 240 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly' },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly' },
    { name: 'done', displayName: '% done', dataType: 'Whole.None' },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]

const loadTasks = async (taskRuntime: ITaskRuntime): Promise<ITaskGridLoadResult> => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: { PrimaryIdAttribute: 'taskid', LogicalName: 'task' }, columns: COLUMNS }),
    //startDate and endDate are required by TaskGantt
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule()]
//the library module is required
const ganttModules = [createLibraryModule(), createBarDraggingModule(), createTaskTooltipModule()]

const Plan = () => <TaskGrid.DatasetControl onLoad={loadTasks} enableCreation enableEditing height='520px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start><TaskGantt.ZoomSlider /></DatasetControl.Header.Start>
        <DatasetControl.Header.End><TaskGrid.DatasetControl.Ribbon /></DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={55}>
            <TaskGrid.Root defaultExpandedLevel={1} modules={gridModules} />
            <TaskGantt.Root modules={ganttModules} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskGrid.DatasetControl>

ReactDOM.render(<App><Plan /></App>, document.getElementById('root'))
```

## API

### `TaskGantt.Root` (`ITaskGanttProps`)

| Prop | Type | Default | Notes |
|---|---|---|---|
| `modules` | `IGanttModule[]` | required | Read once at mount. Must include `createLibraryModule()` or `createProLibraryModule(…)`, else throws "TaskGantt needs a library module…" |
| `stateKey` | `string` | — | Where the zoom is kept per view; read once at mount |
| `timelineLimits` | `{ start?: Dayjs, end?: Dayjs }` | today ± 25 years | Widened to fit the tasks |
| `components` | `ITaskGanttComponents` | — | Slots below |
| `onSetup` | `(gantt: IGantt) => void` | — | Each mount, before init: add hooks and subscribe |
| `onReady` | `(gantt: IGantt) => void` | — | Once per mount when loaded and drawn |

`TaskGantt` must sit inside a `TaskGrid.DatasetControl` whose `fieldMapping` has `startDate` and `endDate` (else throws "TaskGantt needs startDate and endDate in the task field mapping."). While drawn, it is the DatasetControl's child control `'gantt'` (`datasetControl.controls.observe('gantt', …)`, for code that cannot use its `onSetup`). It adds ribbon commands Zoom to fit (`ganttZoomToFit`) and Go to today (`ganttGoToToday`).

Namespace parts:

| Part | Props | Notes |
|---|---|---|
| `TaskGantt.Split` | `children: [grid, gantt]`, `stateKey?`, `defaultGanttSize?` (percent, default `60`), `components?: Partial<ISplitComponents>` | Resizable split, grid first. The size is kept per view |
| `TaskGantt.ZoomSlider` | `components?: Partial<IZoomSliderComponents>` | Put in `DatasetControl.Header` |
| `TaskGantt.OverlayLayer`, `TaskGantt.SkeletonLayer` | `components?` (the `overlay` / `skeleton` slots) | What `TaskGantt.Root` draws over the chart: the cover while `gantt.overlay` is shown, the skeleton until the chart is drawn |
| `TaskGantt.Markers`, `.NonWorkingDays`, `.TaskDrawing`, `.TaskSelection`, `.TaskTooltip`, `.Links` | | The modules' adapters and `Ui` (below) |
| `TaskGantt.Ui` | | The plain UI parts: `Chart`, `Overlay`, `Skeleton` (`.Shimmer`), `ZoomSlider` (`.Slider`, `.ZoomButton`), `Split` (`.Group`, `.Pane`, `.Handle`), `Tooltip.Callout` (`.Popup`) |

### `IGantt` (from `useGantt()`, `onSetup`, a module's `onLoad`, or `datasetControl.controls.find('gantt')`)

```ts
interface IGantt extends IRuntime {
    readonly events: IEventSubscriber<{ onChartReady(chart: GanttStatic): void; onTasksParsed(isFirstLoad: boolean): void; onDestroyed(): void }>
    readonly services: IServiceRegistry<IGanttServiceMap> //chart, grid and module services
    readonly modules: IGanttModuleLocator        //get(name) throws, find(name) undefined, observe(name, cb)
    readonly theme: IGanttTheme                   //hooks.styles
    readonly schedule: IGanttSchedule
    readonly overlay: IGanttOverlay
    readonly tasks: IGanttTasks                   //empty until the chart is drawn
    readonly timeline: IGanttTimeline
    readonly zooming: IGanttZooming
    readonly dragging: IGanttDragging
    readonly state: IStateStore                   //kept per view
    readonly hooks: {
        chartConfig: IHookPoint<(chart: GanttStatic) => void>  //DHTMLX config, templates, plugins before drawing
        surfaces: IHookPoint<(surfaces: IGanttSurface[]) => void>
    }
    isChartReady(): boolean
    getSurfaces(): IGanttSurface[]
    getProps(): ITaskGanttProps
    getTaskRuntime(): ITaskRuntime
    getLabels(set): ILabels
    getLibrary(): { Gantt, isPro: boolean }
    render(): void                                //redraw after a hook's answer changed
}
```

### The Gantt's objects and services

`theme`, `schedule`, `overlay` (`show(key)`, `hide(key)`, `isVisible()`), `tasks`, `timeline`, `zooming`, `dragging` and `state` are getters on `IGantt`, there from `onSetup` on, so add their hooks directly (`gantt.tasks.hooks.task.add(…)`). Their methods that move the chart work once it is drawn: check `gantt.isChartReady()` or wait for `events.onChartReady`.

`gantt.services` holds only what arrives later and what modules provide: `chart` (DHTMLX `GanttStatic`, provided just before it is drawn) and `grid` (the TaskGrid's `IGrid`, once both are drawn). Read them with `gantt.services.observe(key, service => cleanup?)` in modules, or `useGanttService(key)` in components (`undefined` first, re-renders when it arrives). `useProvideService(useGantt().services, key, service)` (main entry) provides one of yours, declared on `IGanttModuleServiceMap`, while a component inside the Gantt is mounted.

| Getter | Members |
|---|---|
| `tasks: IGanttTasks` | `getRecord(taskId)`, `isLocked(id)`, `isInSavingChain(id)`, `isSaving(id)`, `getTaskIds()`, `parse()`; `hooks.task((task: Task, { record }) => void)` (set `color`, `type`, `readonly`, any field the templates read), `hooks.taskClass((classNames, { record, task }) => void)`, `hooks.rowClass((classNames, { record, task }) => void)` |
| `zooming: IGanttZooming` | `getPosition()`, `setPosition(n)`, `zoomToFit()` (tasks, else the project), `zoomToRange(span)`, `showTask(record)`, `isDayScaleVisible()`, `getPixelsPerDay()`, `restore()`, `events.onZoomChanged()`, `hooks.scaleLabel((result: { label }, { date, unit, step, row }) => void)` |
| `timeline: IGanttTimeline` | `jumpToToday()`, `fitRangeTo(span)`, `ensureRange(date, msPerPixel)`, `extendRangeStart(date)`, `extendRangeEnd(date)`, `restoreRange()`, `renderWithDateAt(date, x)`, `getTimelineX(clientX)`, `getViewportWidth()`, `executeWithScrollBlock(cb)`, `isScrollBlocked()`, `hooks.cellClass((classNames, { date }) => void)`, `hooks.scaleCellClass(…)` |
| `schedule: IGanttSchedule` | `getSpan(record)`, `getPlacement(record)` (`{ kind: 'span', span }` or `{ kind: 'milestone', date, edges }`), `getDate(record, 'start' \| 'end')`, `getRange(records)`, `getDuration(record)` (minutes), `calculateDuration(span, record?)`, `save(record, span)`, `saveMilestone(record, date, edges)`, `getColumnValues(span, record?)`, `hasTimeOfDay()`, `formatSpan(span)`, `formatDate(date, edge)`, `formatDuration(min)`, `getSnapMinutes(edge)`, `snapEdge`/`snapMove`/`snapSpan`/`snapMilestone`, `hooks.duration((result: { duration }, { span, record? }) => void)`, `hooks.snap((result: { span }, { change, original?, anchor? }) => void)` |
| `dragging: IGanttDragging` | `disableDragging(): () => void` (returns the release), `isDraggingDisabled()`, events `onDragStarted`, `onDragEnded`, `onDraggingDisabledChanged` |

`IGanttSpan = { start: Date, end: Date }`. `GANTT_TASK_ID_ATTRIBUTE` is the DOM attribute DHTMLX puts the task id in.

### Zoom levels

Zoom is continuous: pixels per day, `getPosition()` `0` (widest) to `1` (closest) on a log scale. The chart draws the finest level whose columns are at least 60px wide (column width 60–160px), with about 15% hysteresis at each change. No level is fixed as the default: with no saved zoom (`stateKey` state or the view's `ganttZoom`), the first draw runs `zoomToFit()` (the selected tasks or all of them, else the project's dates, else four weeks either side of today), so the level depends on the tasks and the width.

| Level | Top row | Bottom row (columns) | From px/day | Position (date-only / date-time) |
|---|---|---|---|---|
| `year-quarter` | year | quarter `Q1` | 0.66 | 0 / 0 |
| `year-2month` | year | 2 months `Jan – Feb` | 1 | 0.07 / 0.05 |
| `year-month` | year | month `Jan` | 2 | 0.2 / 0.13 |
| `8week-2week` | 8 weeks, date span | 2 weeks, day span `3 – 16` | 4.3 | 0.34 / 0.22 |
| `4week-week` | 4 weeks, date span | week, day span | 8.6 | 0.47 / 0.3 |
| `4week-4day` | 4 weeks, date span | 4 days | 15 | 0.57 / 0.36 |
| `2week-2day` | 14 days, date span | 2 days | 30 | 0.7 / 0.44 |
| `week-day` | week, date span | day `Mon 3` | 60 | 0.82 / 0.52 |
| `day-12h` … `day-hour` | day, long date | 12, 6, 3, 2, 1 hours | 120 … 1440 | — / 0.6 … 0.89 |

- Month cells exist only in the three widest levels (`year-*`); a scale label hook that wants months checks `unit === 'month'`. Day cells (`unit: 'day'`, `step: 1`) exist from `week-day` on; `isDayScaleVisible()` tells you.
- The hour levels exist only when the start or end column is date-time; with date-only columns the closest level is `week-day` (160 px/day).
- `hooks.scaleLabel` gets the level's `unit` and `step` (`'week'`, `4`), and `row` (`0` top, `1` bottom).

### Dates on the timeline

- A `DateAndTime.DateOnly` end date runs **through** its day: the bar ends at the next midnight, and a saved span writes back the previous day. Same start and end = one-day bar.
- A start without end, or an end without start, draws a milestone. Same date-time start and end draws a milestone.
- Date-only columns snap to days; date-time columns snap to hours or minutes depending on the zoom.
- A duration counts at most `hoursPerDay` per day (`ITaskGridLoadResult.hoursPerDay` or the duration column's metadata, default 24). With non-working days, durations count working days only. If `duration` is mapped, dragging writes it.
- `hooks.duration` changes each calculated duration (clock minutes before the per-day cap).

## Modules

All go in `TaskGantt.Root.modules`. Read one with `useGanttModule(name)` (throws if absent) or `gantt.modules.find(name)`.

| Module (name) | Factory | Notes |
|---|---|---|
| Library (`'library'`, priority -100) | `createLibraryModule()` / `createProLibraryModule({ Gantt })` | Free build imports its CSS itself. PRO: pass the PRO build's `Gantt` export and import its CSS yourself |
| Bar dragging (`'barDragging'`) | `createBarDraggingModule({ enableMove? = true, enableResize? = true })` | Needs `enableEditing` on `TaskGrid.DatasetControl` and `createTaskEditingModule()` in `TaskGrid.Root.modules`. Locked or saving tasks do not move |
| Task drawing (`'taskDrawing'`) | `createTaskDrawingModule({ components?: { preview? } })` | Ctrl+drag on a row draws a new task above that row's task (needs `enableCreation`). Alt+drag on a task without dates draws its dates. `ITaskDrawing`: `isEnabled()`, `create(rowTaskId, span)`, `canDrawDates(taskId)`, `drawDates(taskId, span)` |
| Task selection (`'taskSelection'`) | `createTaskSelectionModule({ enableSelectionBox? = true })` | Click, Ctrl+click, Shift+drag a band; selection is the grid's. Double-click opens the task. `ITaskSelection`: `isSelected(id)`, `select(ids, { isAdditive? })` |
| Task tooltip (`'taskTooltip'`) | `createTaskTooltipModule({ statusColumnName?, components? })` | Name, status pill, progress, dates, duration. `statusColumnName` names an option-set column drawn as a pill |
| Links (`'links'`) | `createLinksModule({ components?: { tooltip? } })` | Draws dependencies as arrows; **needs `createDependenciesModule` (any variant) in `TaskGrid.DatasetControl.modules`**, else throws. Editable with `enableEditing`: drag from a bar's end dot to another bar's dot (the ends pick FS/SS/FF/SF); double-click a link deletes it after a confirm. `ILinks`: `isEditable()` |
| Markers (`'markers'`) | `createMarkersModule({ today?, project?, createStore?, components? })` / `createMemoryMarkersModule({ markers: MemoryTable<IMemoryMarker>, today?, project?, components? })` | Line plus a chip on the scale. Today (palette red, dotted) unless `today: { enableMarker: false }`; project start/end when a project module is loaded (`project: { enableMarkers?, color?, lineStyle? }`) |
| Non-working days (`'nonWorkingDays'`) | `createNonWorkingDaysModule({ enableWeekends? = true, isVisibleByDefault? = true, enableDropOnNonWorkingDays? = false, createStore?, components? })` / `createMemoryNonWorkingDaysModule({ nonWorkingDays: MemoryTable<IMemoryNonWorkingDay>, … })` | Shades weekends and listed days (once the scale shows days); dragged or drawn bars move off them; adds Hide non-working days to `TaskGrid.DatasetControl.Settings` |

Data shapes:

```ts
import type { Dayjs } from 'dayjs'

interface IMarker { id: string; text: string; date: Dayjs; edge?: 'start' | 'end' /*start*/; color?: string; lineStyle?: 'solid' | 'dotted' /*solid*/ }
interface IMemoryMarker extends Omit<IMarker, 'date'> { date: string }  //ISO
interface IMarkersStore { loadMarkers(): Promise<IMarker[]> }
interface IMarkers { events: { onMarkersChanged }; getMarkers(); reload(): Promise<void>; getComponents() }

interface INonWorkingDay<TData = { [key: string]: unknown }> { id: string; date: Dayjs; endDate?: Dayjs; description?: string; recurrence?: string /*RRULE, e.g. 'FREQ=YEARLY'*/; data?: TData }
interface IMemoryNonWorkingDay extends Omit<INonWorkingDay, 'date' | 'endDate'> { date: string; endDate?: string }
interface INonWorkingDaysStore { loadNonWorkingDays(): Promise<INonWorkingDay[]> }
interface INonWorkingDays { isVisible(); setVisible(isVisible); reload(); getNonWorkingDays(date: Date); isNonWorkingDay(date: Date);
    events: { onVisibilityChanged(isVisible), onNonWorkingDaysChanged() } }
```

Write a store for markers or holidays from your API with `createMarkersModule({ createStore: taskRuntime => ({ loadMarkers: async () => … }) })`; dates are `Dayjs` there (get them from `IProject.getStartDate()` and the like, or use the memory variant with ISO strings).

## Extension points

### Hooks

| Hook point | Signature | Use |
|---|---|---|
| `gantt.hooks.chartConfig` | `(chart: GanttStatic) => void` | `chart.config.*`, `chart.templates.*` (return HTML strings), `chart.plugins(…)` before the chart is drawn |
| `tasks.hooks.task` | `(task: Task, { record }) => void` | Bar colour, extra fields for templates |
| `tasks.hooks.taskClass` / `rowClass` | `(classNames: string[], { record, task }) => void` | CSS classes on the bar / row |
| `timeline.hooks.cellClass` / `scaleCellClass` | `(classNames: string[], { date }) => void` | Classes on timeline / scale cells |
| `zooming.hooks.scaleLabel` | `(result: { label: string }, { date, unit, step, row }) => void` | Scale texts (fiscal quarters, week numbers) |
| `schedule.hooks.duration` | `(result: { duration }, { span, record? }) => void` | |
| `schedule.hooks.snap` | `(result: { span }, { change, original?, anchor? }) => void` | Where a dragged bar lands |
| `gantt.hooks.surfaces` | `(surfaces: { key: string, onRender: () => JSX.Element \| null }[]) => void` | Your React content drawn inside the Gantt once the chart is ready; `useGantt()` works there |
| `gantt.theme.hooks.styles` | `(result: { styles: IStyle[] }, fluentTheme) => void` | Fluent `IStyle`s scoped under the chart |

`add(hook, priority?)`: a higher priority runs later; returns its remover.

### Events

`gantt.events`: `onChartReady(chart)`, `onTasksParsed(isFirstLoad)`, `onDestroyed()`. Use the chart's own events with `chart.attachEvent(name, handler)` / `chart.detachEvent(id)` (e.g. `'onContextMenu'`, `'onTaskClick'`).

### Slots

| Where | Key | Slots |
|---|---|---|
| `TaskGantt.components` | `chart` | `onRender(HTMLAttributes)`, `onRenderChart({ chartRef, className })` |
| | `overlay` | `onRender(HTMLAttributes)` |
| | `skeleton` | `onRender(HTMLAttributes)`, `onRenderSkeleton({ scaleHeight?, rowHeight?, rowCount? })` (default `TaskGantt.Ui.Skeleton.Shimmer`) |
| `TaskGantt.Split.components` | | `onRender({ className, onResize, children })`, `onRenderPane({ className, pane: 'grid' \| 'gantt', defaultSize, children })`, `onRenderHandle({ className })` |
| `TaskGantt.ZoomSlider.components` | | `onRender(HTMLAttributes)`, `onRenderSlider({ className, value, min, max, step, disabled?, ariaLabel?, onChange(value) })`, `onRenderZoomButton({ className, direction: 'in' \| 'out', title?, disabled?, onStep, onHoldStart, onHoldEnd })` |
| Task tooltip `components` | `onRender` | `() => JSX.Element \| null`: the whole tooltip, composed from `TaskGantt.TaskTooltip` parts |
| | `callout`, `header` (+ `status`), `body`, `footer`, `fieldList`, `progress`, `dateRange` | Slots of each default part |
| Links `components.tooltip` | `onRender` + part keys | Compose from `TaskGantt.Links` parts |
| Task drawing `components.preview` | | `onRenderRow({ className, top, height, children })`, `onRenderSpan({ className, left, width, height })`, `onRenderCallout(IUiCalloutRenderProps)`, `onRenderText({ className, text })` |
| Markers `components` | `layer` | `onRender(HTMLAttributes)` |
| | `column` | `onRender({ className, left, children })` |
| | `track` | `onRender({ className, scaleHeight, children })` |
| | `scale` | `onRender({ className, scaleHeight, row, rowHeight, direction, children })` |
| | `line` | `onRender({ className, color, lineStyle })` |
| | `chip` | `onRender({ className, text, title, color, maxWidth?, measureRef? })` |
| Non-working days `components.tooltip` | | `onRender(IUiCalloutRenderProps)`, `onRenderContainer`, `onRenderDescription({ day: { id, description } })` |

Each marker slot has only `onRender`; defaults are `TaskGantt.Markers.Ui.Chip.Label`, `.Line.Stroke`, `.Column.Box`, `.Track.Box` and `.Scale.Box` (`<TaskGantt.Markers.Ui.Chip.Label {...props} />` draws the default chip). Inside a marker slot, `useMarker()` returns `{ marker: IMarker, left }`.

Tooltip parts: `TaskGantt.TaskTooltip.Renderer` (the default), `.Callout`, `.Header`, `.Ui.Body`, `.Ui.Footer` (`.Ui.Footer.Start/.End`), `.FieldList`, `.Field({ columnName, iconName?, components? })`, `.StartDate`, `.EndDate`, `.Duration`, `.DateRange`, `.Progress`. Inside, `useTaskTooltip()` returns `{ gantt, record, task, target, span?, milestone?, duration?, color? }`. `Field.Value` (main entry) draws a labelled row: `<Field.Value label iconName>{children}</Field.Value>`.

Link tooltip parts: `TaskGantt.Links.Renderer`, `.Callout`, `.Header`, `.Ui.Body`, `.Ui.Footer`, `.FieldList`, `.Task`, `.Predecessor`, `.Successor`, `.DateRange`; `useLinkTooltip()` returns `{ gantt, dependency, predecessor?, successor?, target }`.

### Writing a Gantt module

```ts
declare module '@talxis/base-controls' {
    interface IGanttModuleMap { taskMenu: void }
}
const taskMenuModule: IGanttModule<'taskMenu'> = {
    name: 'taskMenu',
    onLoad: gantt => {   //every mount, before the chart is drawn; the return value is the module's object
        gantt.hooks.surfaces.add(surfaces => surfaces.push({ key: 'taskMenu', onRender: () => <TaskMenu /> }))
    },
}
```

`onLoad(gantt, { signal })`; optional `priority` and `onDestroy(instance)`. Add hooks straight on the getters (`gantt.tasks`, `gantt.zooming`, `gantt.timeline`, …), use `gantt.services.observe('chart' | 'grid', cb)` for what arrives with the chart, and `gantt.getTaskRuntime()` for the task side.

## Recipes

The module names below are declared like `taskMenu` above:

```ts
declare module '@talxis/base-controls' {
    interface IGanttModuleMap { statusBars: void; barContent: void; fiscalScale: void }
}
```

To colour bars by status:

```ts
const statusBars: IGanttModule<'statusBars'> = {
    name: 'statusBars',
    onLoad: gantt => {
        gantt.tasks.hooks.task.add((task, { record }) => {
            task.color = Number(record.getValue('status')) === 4 ? '#107c10' : undefined
        })
    },
}
```

To write text on and beside bars, with scoped styles:

```ts
const barContent: IGanttModule<'barContent'> = {
    name: 'barContent',
    onLoad: gantt => {
        gantt.tasks.hooks.task.add((task, { record }) => { task.due = record.getFormattedValue('due') })
        gantt.hooks.chartConfig.add(chart => {
            chart.templates.task_text = (start, end, task) => task.progress ? Math.round(task.progress * 100) + '%' : ''
            chart.templates.rightside_text = (start, end, task) => '<span class="due">' + task.due + '</span>'
        })
        gantt.theme.hooks.styles.add((result, theme) => result.styles.push({ '.due': { color: theme.palette.neutralSecondary } }))
    },
}
```

To compose your own tooltip:

```tsx
const HoursLeft = () => {
    const { record } = useTaskTooltip()
    return <Field.Value label='Hours left' iconName='Clock'>{Number(record.getValue('effort')) * (100 - Number(record.getValue('done'))) / 100} h</Field.Value>
}
const tooltip = createTaskTooltipModule({ statusColumnName: 'status', components: {
    onRender: () => <TaskGantt.TaskTooltip.Callout>
        <TaskGantt.TaskTooltip.Header />
        <TaskGantt.TaskTooltip.Ui.Body><TaskGantt.TaskTooltip.FieldList><TaskGantt.TaskTooltip.Field columnName='priority' iconName='Flag' /><HoursLeft /></TaskGantt.TaskTooltip.FieldList></TaskGantt.TaskTooltip.Ui.Body>
        <TaskGantt.TaskTooltip.Ui.Footer><TaskGantt.TaskTooltip.FieldList><TaskGantt.TaskTooltip.DateRange /></TaskGantt.TaskTooltip.FieldList></TaskGantt.TaskTooltip.Ui.Footer>
    </TaskGantt.TaskTooltip.Callout>,
} })
//the view must load 'status', 'priority', 'effort': list them, hidden if needed: { name: 'status', isHidden: true }
```

To add a right-click menu on bars (surface + DHTMLX event):

```tsx
const TaskMenu = () => {
    const gantt = useGantt()
    const chart = useGanttService('chart')
    const [menu, setMenu] = React.useState<{ taskId: string, x: number, y: number }>()
    React.useEffect(() => {
        if (!chart) return
        const eventId = chart.attachEvent('onContextMenu', (taskId, linkId, event) => {
            if (taskId) {
                event.preventDefault()
                const { clientX, clientY } = event as MouseEvent
                setMenu({ taskId: String(taskId), x: clientX, y: clientY })
            }
            return true
        })
        return () => chart.detachEvent(eventId)
    }, [chart])
    const record = menu && gantt.tasks.getRecord(menu.taskId)
    if (!menu || !record) return null
    return <ContextualMenu target={{ x: menu.x, y: menu.y }} onDismiss={() => setMenu(undefined)} items={[
        { key: 'show', text: 'Show on timeline', onClick: () => gantt.zooming.showTask(record) },
        { key: 'sub', text: 'Add a subtask', onClick: () => { gantt.getTaskRuntime().tasks.create(menu.taskId, { position: 'last' }) } },
    ]} />
}
```

To mark milestones and holidays:

```ts
const milestones = new MemoryTable<IMemoryMarker>({ idKey: 'id', rows: [{ id: 'movein', text: 'Move-in day', date: '2026-03-27', color: '#8764b8' }] })
const holidays = new MemoryTable<IMemoryNonWorkingDay>({ idKey: 'id', rows: [
    { id: 'newyear', date: '2026-01-01', description: 'New Year', recurrence: 'FREQ=YEARLY' },
    { id: 'easter', date: '2026-04-03', endDate: '2026-04-06', description: 'Easter' },
] })
const ganttModules = [createLibraryModule(), createMemoryMarkersModule({ markers: milestones, today: { lineStyle: 'solid' } }),
    createMemoryNonWorkingDaysModule({ nonWorkingDays: holidays })]
//<TaskGrid.DatasetControl.Settings /> in the header shows the Hide non-working days toggle
```

To replace one marker's chip, keeping the rest default:

```tsx
const Chip = (props: React.ComponentProps<typeof TaskGantt.Markers.Ui.Chip.Label>) => {
    const { marker } = useMarker()
    if (marker.id !== 'movein') return <TaskGantt.Markers.Ui.Chip.Label {...props} />
    return <span ref={props.measureRef} className={props.className} title={props.title} style={{ background: props.color, color: 'white' }}>{props.text}</span>
}
createMemoryMarkersModule({ markers: milestones, components: { chip: { onRender: props => <Chip {...props} /> } } })
```

To draw dependency arrows:

```ts
const controlModules = [createMemoryDependenciesModule({ dependencies: dependencyTable })]  //TaskGrid.DatasetControl.modules
const ganttModules = [createLibraryModule(), createLinksModule()]                           //TaskGantt.Root.modules
```

To relabel the scale (fiscal quarters from July):

```ts
const fiscal: IGanttModule<'fiscalScale'> = {
    name: 'fiscalScale',
    onLoad: gantt => {
        gantt.zooming.hooks.scaleLabel.add((result, { date, unit }) => {
            if (unit === 'quarter') {
                const year = date.getMonth() >= 6 ? date.getFullYear() + 1 : date.getFullYear()
                result.label = 'FY' + String(year).slice(2) + ' Q' + (Math.floor(((date.getMonth() + 6) % 12) / 3) + 1)
            }
        })
    },
}
```

To shade timeline columns (e.g. a freeze period):

```ts
gantt.timeline.hooks.cellClass.add((classNames, { date }) => {
    if (date >= FREEZE_START && date < FREEZE_END) classNames.push('freeze')
})
gantt.theme.hooks.styles.add(result => result.styles.push({ '.freeze': { background: 'rgba(209, 52, 56, 0.08)' } }))
```

To zoom or scroll from your own buttons (inside `TaskGantt`, e.g. a surface, which is drawn once the chart is ready):

```tsx
const gantt = useGantt()
<DefaultButton text='Fit' onClick={() => gantt.zooming.zoomToFit()} />
<DefaultButton text='Today' onClick={() => gantt.timeline.jumpToToday()} />
```

From a DatasetControl module, which cannot use the Gantt's `onSetup`, reach it as a child control: `datasetControl.controls.observe('gantt', gantt => gantt.events.addEventListener('onChartReady', () => gantt.zooming.zoomToFit()))`.

To use DHTMLX PRO:

```ts
import { Gantt } from 'your-dhtmlx-gantt-pro-package'
import 'your-dhtmlx-gantt-pro-package/codebase/dhtmlxgantt.css'
const ganttModules = [createProLibraryModule({ Gantt }), /* … */]
```

## Pitfalls

- **Modules own some `chart.templates`**: `createLinksModule` sets `link_class` and `drag_link_class` in its `chartConfig` hook. To add to one, run after it (`gantt.hooks.chartConfig.add(hook, 10)`) and keep its result: `const previous = chart.templates.link_class; chart.templates.link_class = link => [previous(link), link.type === '1' ? 'link-late' : ''].join(' ')`.
- **A coloured link keeps grey corners and arrowhead**: dhtmlx Gantt (9 and later; 10 is installed) draws a link's line, corners and arrow from the CSS variable `--dhx-gantt-link-background`. Set the variable on your `link_class` class instead of the line's `background-color`: `.link-late { --dhx-gantt-link-background: #d13438; --dhx-gantt-link-background-hover: #a4262c }` (hover swaps in the second).
- **Throws "needs a library module"**: put `createLibraryModule()` (or the PRO one) in `TaskGantt.Root.modules`.
- **Throws "needs startDate and endDate"**: map both in the task `fieldMapping`.
- **Links throw**: `createLinksModule` needs a dependencies module in `TaskGrid.DatasetControl.modules`.
- **Bars do not drag**: `createBarDraggingModule()` needs `enableEditing` and `createTaskEditingModule()` in `TaskGrid.Root.modules`. Locked (inactive) and saving tasks stay put.
- **Ctrl+drag draws nothing**: task drawing needs `enableCreation`.
- **Tooltip status pill or field empty**: the tooltip reads only columns the view loads. List `statusColumnName` and every `TaskGantt.TaskTooltip.Field` column in the view, `isHidden: true` if they should not show in the grid.
- **`useGanttService('chart')` is `undefined`** on the first render: `chart` and `grid` arrive later. Guard, or use `services.observe` in a module. `gantt.zooming`, `gantt.timeline` and the other getters are always there, but move the chart only once `gantt.isChartReady()`.
- **`useGantt()` throws** outside `TaskGantt`. Draw your component as a surface (or in a tooltip/marker slot) to be inside.
- **Hook added too late**: add `chartConfig` hooks in a module's `onLoad` or `onSetup`, which run before the chart is drawn; after that call `gantt.render()`.
- **Modules prop changes ignored**: `modules` is read once at mount; keep the array outside the component or in `useMemo`.
- **Bar ends a day late/early**: a date-only end is inclusive (the bar covers the whole day). Map date-time columns if you need times.
- **Bars jump off holidays**: with the non-working-days module, dropped or drawn bars move to working days unless `enableDropOnNonWorkingDays: true`.
- **`TaskGantt.Split`** takes exactly two children, grid first.
- **PRO CSS missing**: `createProLibraryModule` does not import CSS.
- **Option-set values are strings**: `Number(record.getValue('status'))` before comparing.
