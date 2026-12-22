# Gantt chart

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers `TaskGantt`: the bars of a `TaskGrid` on a timeline.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

`TaskGantt` draws the tasks of a `TaskGrid` as bars beside it, row for row. Read this file when a plan needs a timeline. Loading, the field mapping, editing and the task modules are in `talxis-frontend-task-grid.md`; saving to a backend is in `talxis-frontend-task-stores.md`. For events in a week or month view use another component: this is a project timeline, not a calendar.

## Start from this plan

```tsx
import ReactDOM from 'react-dom'
import { App, createBarDraggingModule, createLibraryModule, createLinksModule, createMarkersModule, createMemoryDependenciesModule, createNonWorkingDaysModule, createRowSelectionModule, createTaskEditingModule, createTaskSelectionModule, createTaskTooltipModule, DatasetControl, MemoryTable, MemoryTaskStore, TaskGantt, TaskGrid } from '@talxis/frontend'
import type { ITaskDependency, ITaskGridLoadResult, ITaskRuntime } from '@talxis/frontend'
import { DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IRawRecord } from '@talxis/frontend/data'

const parent = (id: string) => [{ id: { guid: id }, etn: 'task', name: '' }]
const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: [
    { taskid: 'move', subject: 'Move office', parentid: null, stackrank: '0|100000:', statecode: 0, start: '2026-01-05', due: '2026-01-30', done: 30 },
    { taskid: 'lease', subject: 'Sign the lease', parentid: parent('move'), stackrank: '0|100000:', statecode: 0, start: '2026-01-05', due: '2026-01-09', done: 100 },
    { taskid: 'desks', subject: 'Order desks', parentid: parent('move'), stackrank: '0|200000:', statecode: 0, start: '2026-01-12', due: '2026-01-30', done: 0 },
] })
const dependencies = new MemoryTable<ITaskDependency>({ idKey: 'id', rows: [{ id: 'd1', predecessorTaskId: 'lease', successorTaskId: 'desks', type: 'finishToStart' }] })

const DATE_ONLY = { Behavior: DateTimeBehavior.DateOnly }
const COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 240 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', metadata: DATE_ONLY },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', metadata: DATE_ONLY },
    { name: 'done', displayName: '% done', dataType: 'Whole.None' },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: { PrimaryIdAttribute: 'taskid', LogicalName: 'task' }, columns: COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const controlModules = [createMemoryDependenciesModule({ dependencies })]
const gridModules = [createTaskEditingModule(), createRowSelectionModule({ mode: 'multiple' })]
const ganttModules = [createLibraryModule(), createBarDraggingModule(), createTaskSelectionModule(), createTaskTooltipModule(), createLinksModule(), createMarkersModule(), createNonWorkingDaysModule()]

const Plan = () => <TaskGrid.DatasetControl onLoad={loadTasks} modules={controlModules} enableCreation enableEditing enableDeletion height='520px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start><TaskGantt.ZoomSlider /></DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <TaskGrid.DatasetControl.Ribbon />
            <TaskGrid.DatasetControl.Settings />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGantt.Split stateKey='split' defaultGanttSize={55}>
            <TaskGrid.Root stateKey='grid' defaultExpandedLevel={1} modules={gridModules} />
            <TaskGantt.Root stateKey='gantt' modules={ganttModules} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskGrid.DatasetControl>

ReactDOM.render(<App><Plan /></App>, document.getElementById('root'))
```

Four things the chart cannot do without:

- `startDate` and `endDate` in the `fieldMapping`.
- `createLibraryModule()` in `TaskGantt.Root.modules`. The other modules are optional.
- A drawn `TaskGrid.Root` in the same `TaskGrid.DatasetControl`. The chart takes its rows, order, open branches, filter and row heights from the grid, and stays a skeleton without it.
- `height` on `TaskGrid.DatasetControl`: a CSS length, or `'100%'` inside a parent that has a height. The split fills what the header leaves.

`TaskGantt.Split` takes exactly two children, the grid first. `defaultGanttSize` is the chart's share in percent (60 when left out). It is read once, as the split mounts. The user can drag the divider. Both sides scroll together. On a phone give the chart less, or the task names disappear: `defaultGanttSize={useCompact() ? 30 : 55}` in a component inside `<BreakpointCompactProvider>` (both from `@talxis/frontend`).

The three `stateKey`s keep the divider, the scroll position and the zoom. Without them a Refresh or a view switch, which build the parts anew, puts them back to the start. Each is kept for each view, and past the control's own life when `TaskGrid.DatasetControl` has a `stateKey` too (`talxis-frontend-state.md`).

## Choose what the chart does

All of these go in `TaskGantt.Root.modules`, which is read once: keep the array outside the component.

| Module | Gives | Needs |
|---|---|---|
| `createBarDraggingModule({ enableMove?, enableResize? })` | Drag a bar to move it, its ends to resize it | `enableEditing`, and `createTaskEditingModule()` in `TaskGrid.Root.modules` |
| `createTaskDrawingModule()` | Ctrl+drag on a row draws a new task above that row's task. Alt+drag gives dates to a task that has none and no subtasks | `enableCreation` for the first; the same as dragging for the second |
| `createTaskSelectionModule({ enableSelectionBox? })` | Click, Ctrl+click, Shift+click a range, Shift+drag a box. The grid's rows are selected with it. A double click opens the task | |
| `createTaskTooltipModule({ statusColumnName?, components? })` | Name, status, progress, dates and duration on hover | The status column in the view |
| `createLinksModule({ components? })` | Dependencies as arrows | A dependencies module in `TaskGrid.DatasetControl.modules`, else it throws |
| `createMarkersModule({ today?, project?, createStore?, components? })` | A line at today, at the project's start and end, and at your own dates | A project module for the project's dates |
| `createNonWorkingDaysModule({ enableWeekends?, isVisibleByDefault?, enableDropOnNonWorkingDays?, createStore?, components? })` | Shaded weekends and holidays, left out of durations | |

The ribbon gets Zoom to fit and Go to today (`ganttZoomToFit`, `ganttGoToToday`), and a task's name cell Show on timeline.

**What the chart does not do**: it does not move successors when a task moves, and does not stretch parents over their subtasks. A parent's bar shows the parent's own dates and percentage. Do both where tasks are saved, and return the changed rows (`talxis-frontend-task-stores.md`, "Show what the server changed").

A dragged bar saves start, end and, when mapped, `duration` as one edit of the task. When the server refuses, the row shows the error like any cell and the bar stays where it was dropped (`talxis-frontend-task-stores.md`, "When the server refuses").

### Show a read-only chart

Leave out `enableEditing` and `enableCreation`: bars, links and drawing are then off, even with their modules loaded. A double click still opens the task; leave out the selection module to stop that.

### Draw and edit dependencies

Load a dependencies module on the control and `createLinksModule()` on the chart, as in the example. With `enableEditing` the user drags from the dot at the end of a bar to another bar; the two ends decide the type (`'finishToStart'`, `'startToStart'`, `'finishToFinish'`, `'startToFinish'`). A double click on an arrow deletes it after a question. A link to itself, a second link between two tasks and a loop are refused with a message. A link to a task without dates is not drawn.

### Mark dates and holidays

```tsx
import { createLibraryModule, createMemoryMarkersModule, createMemoryNonWorkingDaysModule, MemoryTable } from '@talxis/frontend'
import type { IMemoryMarker, IMemoryNonWorkingDay } from '@talxis/frontend'

const milestones = new MemoryTable<IMemoryMarker>({ idKey: 'id', rows: [
    { id: 'handover', text: 'Handover', date: '2026-01-23', color: '#8764b8' },
    { id: 'freeze', text: 'Freeze', date: '2026-01-28', edge: 'end', lineStyle: 'dotted' },
] })
const holidays = new MemoryTable<IMemoryNonWorkingDay>({ idKey: 'id', rows: [
    { id: 'newyear', date: '2026-01-01', description: 'New Year', recurrence: 'FREQ=YEARLY' },
    { id: 'easter', date: '2026-04-03', endDate: '2026-04-06', description: 'Easter' },
] })

const ganttModules = [
    createLibraryModule(),
    createMemoryMarkersModule({ markers: milestones, today: { lineStyle: 'solid' }, project: { enableMarkers: false } }),
    createMemoryNonWorkingDaysModule({ nonWorkingDays: holidays }),
]
```

- `today` and `project` take `color` and `lineStyle`; `today: { enableMarker: false }` hides today.
- `recurrence` is an RRULE that counts from `date` on, so start it before the plan does. Weekends are Saturday and Sunday; for others set `enableWeekends: false` and add rows such as `{ id: 'friday', date: '2020-01-03', recurrence: 'FREQ=WEEKLY' }`.
- A moved bar keeps its working time and never starts or ends on a non-working day, unless `enableDropOnNonWorkingDays` is set.
- Days are shaded only while the scale shows days. "Hide non-working days" is in `TaskGrid.DatasetControl.Settings`.
- From your API: `createMarkersModule({ createStore: () => ({ loadMarkers: async () => […] }) })` and `createNonWorkingDaysModule({ createStore: () => ({ loadNonWorkingDays: async () => […] }) })`, the same shapes with Dayjs dates.
- After the data changed: `gantt.modules.find('markers')?.reload()`, `gantt.modules.find('nonWorkingDays')?.reload()`.

## Dates on the timeline

| The task has | Drawn |
|---|---|
| Date-only start and end | A bar through the whole last day. The same day twice is a one-day bar |
| Date-time start and end | A bar between the two times. The same time twice is a milestone |
| Only a start or only an end | A milestone |
| No dates, or an end before the start | Nothing |

- Date-only columns snap to days. Date-time columns snap from 15 minutes to a day, finer the closer the zoom.
- Without a mapped `duration`, the tooltip counts it from the dates: at most `hoursPerDay` for each day, working days only with the non-working days module.

## Zoom and scroll

The first draw fits the selected tasks or all of them into the width; without tasks the project's dates; else four weeks around today. The user zooms with `<TaskGantt.ZoomSlider />` or Ctrl+wheel. The scale runs from years and quarters to weeks and days; hours need a date-time start or end column. No level can be fixed: choose a range.

```tsx
import dayjs from 'dayjs'
import { TaskGantt } from '@talxis/frontend'
import type { IGantt, IGanttModule } from '@talxis/frontend'

const showThisQuarter = (gantt: IGantt) => {
    const start = dayjs().startOf('month')
    gantt.zooming.zoomToRange({ start: start.toDate(), end: start.add(3, 'month').toDate() })
}

const Chart = (props: { modules: IGanttModule[] }) => <TaskGantt.Root modules={props.modules} onReady={showThisQuarter} timelineLimits={{ start: dayjs('2025-01-01'), end: dayjs('2027-12-31') }} />
```

With a user views module (`talxis-frontend-views.md`) a saved view also keeps the zoom, the divider and whether non-working days show.

`timelineLimits` is how far the timeline scrolls: 25 years either way when left out, always wide enough for the tasks. More: `zooming.zoomToFit()`, `zooming.showTask(record)`, `timeline.jumpToToday()`.

## Change how bars look

Hooks are added in a module's `onLoad`, or in `onSetup` of `TaskGantt.Root`. This module colours bars by status, writes on them and shades a period:

```tsx
import type { IGanttModule } from '@talxis/frontend'

declare module '@talxis/frontend' {
    interface IGanttModuleMap { planLook: void }
}

const COLOURS: { [status: number]: string } = { 3: '#c19c00', 4: '#107c10' }
const FREEZE = { start: new Date(2026, 0, 26), end: new Date(2026, 0, 31) }

export const planLookModule: IGanttModule<'planLook'> = {
    name: 'planLook',
    onLoad: gantt => {
        gantt.tasks.hooks.task.add((task, { record }) => {
            task.color = COLOURS[Number(record.getValue('status'))]
            task.note = `${record.getFormattedValue('due')} · ${Math.round((task.progress ?? 0) * 100)}%`
        })
        gantt.tasks.hooks.taskClass.add((classNames, { record }) => {
            if (record.getValue('iscritical')) {
                classNames.push('critical')
            }
        })
        gantt.hooks.chartConfig.add(chart => {
            chart.templates.rightside_text = (_start, _end, task) => `<span class="note">${task.note}</span>`
        })
        gantt.timeline.hooks.cellClass.add((classNames, { date }) => {
            if (date >= FREEZE.start && date < FREEZE.end) {
                classNames.push('freeze')
            }
        })
        gantt.theme.hooks.styles.add((result, theme) => result.styles.push({
            '.note': { color: theme.semanticColors.bodyText },
            '.critical': { outline: `2px solid ${theme.palette.red}` },
            '.freeze': { backgroundColor: theme.palette.neutralLighter },
        }))
    },
}
```

- Bars have no text of their own. Write it **beside** the bar as above: text on a bar (`task_text`) crosses the dark done part and the light rest, so no colour is readable on both. Templates return HTML: escape text that users typed.
- The hooks read only columns the view loads. List `status` and `iscritical` in the view, with `isHidden: true` if the grid should not show them.
- After something a hook reads has changed outside the tasks, call `gantt.tasks.parse()` for task hooks, `gantt.render()` for the rest.
- `chart.config` and `chart.templates` are those of dhtmlx-gantt. Set them only in `chartConfig`: it runs before the chart is drawn.
- Arrows: the links module has already set `chart.templates.link_class` when your hook runs. To add a class, call the previous template and append to its result. Colour an arrow with the CSS variables `--dhx-gantt-link-background` and `--dhx-gantt-link-background-hover` on that class.

Scale texts, such as fiscal quarters from July:

```ts
const relabelQuarters = (gantt: IGantt) => {
    gantt.zooming.hooks.scaleLabel.add((result, { date, unit }) => {
        if (unit === 'quarter') {
            const fiscalYear = date.getFullYear() + (date.getMonth() >= 6 ? 1 : 0)
            result.label = `FY${String(fiscalYear).slice(2)} Q${Math.floor(((date.getMonth() + 6) % 12) / 3) + 1}`
        }
    })
}
```

`unit` is `'year'`, `'quarter'`, `'month'`, `'week'`, `'day'` or `'hour'`, `step` how many of them a cell spans, `row` `0` for the upper row. Month cells are drawn only in the widest levels, single days only close up.

### Build your own tooltip

```tsx
import { createTaskTooltipModule, Field, TaskGantt, useTaskTooltip } from '@talxis/frontend'

const { TaskTooltip } = TaskGantt

const HoursLeft = () => {
    const { record } = useTaskTooltip()
    const hours = Number(record.getValue('effort')) * (100 - Number(record.getValue('done'))) / 100
    return <Field.Value label='Hours left' iconName='Clock'>{hours}</Field.Value>
}

const tooltipModule = createTaskTooltipModule({ statusColumnName: 'status', components: {
    onRender: () => <TaskTooltip.Callout>
        <TaskTooltip.Header />
        <TaskTooltip.Ui.Body>
            <TaskTooltip.FieldList>
                <TaskTooltip.Field columnName='priority' iconName='Flag' />
                <HoursLeft />
            </TaskTooltip.FieldList>
        </TaskTooltip.Ui.Body>
        <TaskTooltip.Ui.Footer>
            <TaskTooltip.FieldList><TaskTooltip.DateRange /></TaskTooltip.FieldList>
        </TaskTooltip.Ui.Footer>
    </TaskTooltip.Callout>,
} })
```

Other parts: `StartDate`, `EndDate`, `Duration`, `Progress`, and `Renderer`, the default tooltip. `useTaskTooltip()` gives `{ gantt, record, task, target, span?, milestone?, duration?, color? }`. Instead of `onRender`, single parts change through the keys `callout`, `header`, `body`, `footer`, `fieldList`, `progress` and `dateRange`.

An arrow's tooltip works the same: `createLinksModule({ components: { tooltip: { onRender } } })`, the parts of `TaskGantt.Links` (`Callout`, `Header`, `FieldList`, `Predecessor`, `Successor`, `DateRange`, `Ui.Body`, `Ui.Footer`) and `useLinkTooltip()` with `{ gantt, dependency, predecessor?, successor?, target }`.

## Add your own content: a right-click menu

A surface is a component of yours drawn inside the chart. `useGantt()` works in it; outside `TaskGantt.Root` it throws.

```tsx
import React from 'react'
import { ContextualMenu, useGantt, useGanttService } from '@talxis/frontend'
import type { IGanttModule } from '@talxis/frontend'

declare module '@talxis/frontend' {
    interface IGanttModuleMap { taskMenu: void }
}

const TaskMenu = () => {
    const gantt = useGantt()
    const chart = useGanttService('chart')
    const [menu, setMenu] = React.useState<{ taskId: string; x: number; y: number }>()

    React.useEffect(() => {
        if (!chart) {
            return
        }
        const eventId = chart.attachEvent('onContextMenu', (taskId, _linkId, event) => {
            if (taskId) {
                const { clientX, clientY } = event as MouseEvent
                event.preventDefault()
                setMenu({ taskId: String(taskId), x: clientX, y: clientY })
            }
            return true
        })
        return () => { chart.detachEvent(eventId) }
    }, [chart])

    const record = menu && gantt.tasks.getRecord(menu.taskId)
    if (!menu || !record) {
        return null
    }
    const { tasks } = gantt.getTaskRuntime()
    return <ContextualMenu target={{ x: menu.x, y: menu.y }} onDismiss={() => setMenu(undefined)} items={[
        { key: 'show', text: 'Show on timeline', onClick: () => gantt.zooming.showTask(record) },
        { key: 'subtask', text: 'Add a subtask', onClick: () => { tasks.create(menu.taskId, { position: 'last' }) } },
    ]} />
}

export const taskMenuModule: IGanttModule<'taskMenu'> = {
    name: 'taskMenu',
    onLoad: gantt => {
        gantt.hooks.surfaces.add(surfaces => surfaces.push({ key: 'taskMenu', onRender: () => <TaskMenu /> }))
    },
}
```

A Gantt module is `{ name, priority?, onLoad(gantt, { signal }), onDestroy?(instance) }`. `onLoad` runs on every mount before the chart is drawn; what it returns is what `gantt.modules.get(name)` and `useGanttModule(name)` hand out.

From a button in the header, outside the chart, reach the Gantt as a child control:

```tsx
const FitButton = () => {
    const { datasetControl } = useTaskRuntime()
    return <CommandBarButton text='Fit' iconProps={{ iconName: 'ZoomToFit' }} onClick={() => datasetControl.controls.find('gantt')?.zooming.zoomToFit()} />
}
```

## Reference

`TaskGantt.Root` props: `modules`, `timelineLimits`, `stateKey` (where the zoom is kept), `onSetup(gantt)` before each load, `onReady(gantt)` once it is drawn, `components`.

| On `IGantt` | |
|---|---|
| `tasks` | `getRecord(taskId)`, `getTaskIds()`, `isLocked(id)`, `isSaving(id)`, `parse()`; hooks `task`, `taskClass`, `rowClass` |
| `schedule` | `getSpan(record)`, `getPlacement(record)`, `getDuration(record)` (minutes), `save(record, { start, end })`, `formatSpan(span)`, `formatDuration(minutes)`; hooks `duration((result, { span, record? }))`, `snap((result, { change, original?, anchor? }))` |
| `zooming` | `getPosition()`, `setPosition(0…1)`, `zoomToFit()`, `zoomToRange(span)`, `showTask(record)`, `getPixelsPerDay()`, `isDayScaleVisible()`; hook `scaleLabel`; event `onZoomChanged` |
| `timeline` | `jumpToToday()`; hooks `cellClass`, `scaleCellClass` |
| `dragging` | `disableDragging()` returns the release |
| `overlay` | `show(key)`, `hide(key)`: a cover over the chart |
| `services` | `observe('chart' \| 'grid', …)`: the dhtmlx chart and the grid, there once drawn |
| `events` | `onChartReady(chart)`, `onTasksParsed(isFirstLoad)`, `onDestroyed()` |
| `getTaskRuntime()`, `isChartReady()`, `render()` | Methods that move the chart work once `isChartReady()` |

Every hook is added with `.hooks.<name>.add(hook, priority?)` and returns its remover.

| Slots | |
|---|---|
| `TaskGantt.Root` `components` | `chart`: `onRender`, `onRenderChart({ chartRef, className })`. `overlay`: `onRender`. `skeleton`: `onRender`, `onRenderSkeleton` |
| `TaskGantt.Split` `components` | `onRender`, `onRenderPane({ className, pane, defaultSize, children })`, `onRenderHandle({ className })` |
| `TaskGantt.ZoomSlider` `components` | `onRender`, `onRenderSlider({ className, value, min, max, step, onChange, … })`, `onRenderZoomButton({ className, direction, onStep, onHoldStart, onHoldEnd, … })` |
| Markers | `chip`, `line`, `scale`, `track`, `column`, `layer`, each with `onRender`. `useMarker()` gives `{ marker, left }`; defaults such as `TaskGantt.Markers.Ui.Chip.Label` |
| Non-working days | `tooltip`: `onRender`, `onRenderContainer`, `onRenderDescription({ day })` |
| Task drawing | `preview`: `onRenderRow`, `onRenderSpan`, `onRenderCallout`, `onRenderText({ className, text })` |

## Licences

- The chart: `createLibraryModule()` uses the free build of dhtmlx-gantt that comes with the package, and adds its CSS. No key is needed. With a PRO licence, pass your own build, `createProLibraryModule({ Gantt })`, and import its CSS yourself.
- The grid beside it: AG Grid Enterprise, as for every `TaskGrid` (`talxis-frontend-task-grid.md`, "Pitfalls").

## Pitfalls

- **The chart stays a skeleton**: there is no `TaskGrid.Root` in the same control.
- **"TaskGantt needs a library module"** or **"needs startDate and endDate in the task field mapping"**: see the list under the first example.
- **The chart has no height**: `height` is missing on `TaskGrid.DatasetControl`, or it is `'100%'` in a parent without a height.
- **Bars do not drag**: `createTaskEditingModule()` is missing in `TaskGrid.Root.modules`, or the task is inactive or being saved.
- **A bar starts a day early**: the date column has no `DateOnly` behaviour (`talxis-frontend-task-grid.md`, "Dates and durations").
- **An empty field in the tooltip**: the view does not load its column.
- **Zoom, divider or shown holidays reset on Refresh**: a `stateKey` is missing on `TaskGantt.Root` or `TaskGantt.Split`.
- **`useGanttService('chart')` is `undefined` at first**: the chart arrives later and the component draws again.
