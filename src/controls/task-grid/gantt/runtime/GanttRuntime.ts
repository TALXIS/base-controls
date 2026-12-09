import type { GanttStatic } from "dhtmlx-gantt";
import dayjs from "dayjs";
import type { GridApi } from "ag-grid-community";
import { EventEmitter, IRecord } from "@talxis/client-libraries";
import { HookRegistry, IRuntimePartMap, IStateStore, Runtime, ServiceRegistry } from "@core";
import { ILabels, ILabelSet, Labels, LabelsService } from "@labels";
import type { IRibbonCommand } from "@controls/ribbon";
import type { GridCellCommandsHook, IGrid } from "@controls/grid";
import type { ITaskGridServiceMap } from "../../services";
import type { ITaskRuntime } from "../../runtime";
import type { IDatasetControl } from "@controls/dataset-control/runtime";
import type { ITaskViewData } from "../../runtime/provider";
import { TASK_GRID_PRIORITY } from "../../priorities";
import { GANTT_LABELS } from "../labels";
import type { GanttChartConfigHook, GanttSurfacesHook, IGantt, IGanttEvents, IGanttModule, IGanttModuleMap, IGanttServiceMap, IGanttSurface } from "../interfaces";
import { GanttTheme } from "../theme";
import { GanttSchedule, IGanttSchedule, IGanttSpan } from "../schedule";
import { GanttTimeline, IGanttTimeline } from "../timeline";
import { GanttZooming, IGanttZooming } from "../zooming";
import { GanttDragging, IGanttDragging } from "../dragging";
import { GanttTasks, IGanttTasks } from "../tasks";
import { GanttOverlay, IGanttOverlay } from "../overlay";
import { GANTT_CONTAINER_CLASS } from "../chart";
import type { ITaskGanttProps } from "../TaskGantt";
import type { ILibrary } from "../modules/library";

const DEFAULT_TIMELINE_LIMIT_YEARS = 25;

export interface IGanttRuntimeParameters {
    taskRuntime: ITaskRuntime;
    state: IStateStore;
    getLabelsService: () => LabelsService;
    getProps: () => ITaskGanttProps;
}

export class GanttRuntime extends Runtime<IRuntimePartMap, IGanttModuleMap, IGantt> implements IGantt {
    public readonly events = new EventEmitter<IGanttEvents>();
    public readonly services = new ServiceRegistry<IGanttServiceMap>();
    public readonly theme = new GanttTheme();
    private _taskRuntime: ITaskRuntime;
    private _datasetControl: IDatasetControl<ITaskViewData>;
    private _getProps: () => ITaskGanttProps;
    private _getLabelsService: () => LabelsService;
    private _state: IStateStore;
    private _schedule: GanttSchedule;
    private _overlay: GanttOverlay;
    private _timeline: GanttTimeline;
    private _dragging: GanttDragging;
    private _zooming: GanttZooming;
    private _tasks: GanttTasks;
    private _isChartReady = false;
    public readonly hooks = {
        chartConfig: new HookRegistry<GanttChartConfigHook>(),
        surfaces: new HookRegistry<GanttSurfacesHook>(),
    };
    private _removeCellCommandsHook?: () => void;
    private _unsubscribes: (() => void)[] = [];
    private _gridApi?: GridApi<IRecord>;
    private _taskRange?: IGanttSpan;
    private _isTaskRangeStale = true;
    private _resolveDrawn?: () => void;

    constructor(parameters: IGanttRuntimeParameters) {
        super();
        this._taskRuntime = parameters.taskRuntime;
        this._datasetControl = parameters.taskRuntime.datasetControl;
        this._getProps = parameters.getProps;
        this._getLabelsService = parameters.getLabelsService;
        this._state = parameters.state;
        this._schedule = new GanttSchedule(this);
        this._overlay = new GanttOverlay(parameters.taskRuntime.getProvider());
        this._timeline = new GanttTimeline({ gantt: this, getLimits: () => this._getTimelineLimits() });
        this._dragging = new GanttDragging({ gantt: this });
        this._zooming = new GanttZooming({ gantt: this });
        this._tasks = new GanttTasks({ gantt: this, onParsed: this._onTasksParsed });
        this._unsubscribes.push(this._datasetControl.parts.observe('ribbon', ribbon => ribbon.hooks.commands.add(this._addCommands, TASK_GRID_PRIORITY.gantt)));
        //while the dataset control still holds what the chart's teardown reads
        this._unsubscribes.push(this._datasetControl.lifecycle.events.addEventListener('onDestroyed', () => this.lifecycle.destroy()));
    }

    public get schedule(): IGanttSchedule {
        return this._schedule;
    }

    public get overlay(): IGanttOverlay {
        return this._overlay;
    }

    public get tasks(): IGanttTasks {
        return this._tasks;
    }

    public get timeline(): IGanttTimeline {
        return this._timeline;
    }

    public get zooming(): IGanttZooming {
        return this._zooming;
    }

    public get dragging(): IGanttDragging {
        return this._dragging;
    }

    public get state(): IStateStore {
        return this._state;
    }

    public isChartReady(): boolean {
        return this._isChartReady;
    }

    public getSurfaces(): IGanttSurface[] {
        const surfaces: IGanttSurface[] = [];
        this.hooks.surfaces.apply(surfaces);
        return surfaces;
    }

    public getProps(): ITaskGanttProps {
        return this._getProps();
    }

    public getTaskRuntime(): ITaskRuntime {
        return this._taskRuntime;
    }

    public getLabels<T extends Labels>(set: ILabelSet<T>): ILabels<T> {
        return this._getLabelsService().getLabels(set);
    }

    public getLibrary(): ILibrary {
        return this.modules.get('library');
    }

    public render(): void {
        if (this._isChartReady) {
            this.services.get('chart').render();
        }
    }

    /** Draws the chart into the container once the grid beside it is ready. */
    public mount(container: HTMLElement): void {
        this._unsubscribes.push(this._datasetControl.parts.observe('grid', grid => {
            const taskGrid = grid as IGrid<ITaskGridServiceMap>;
            return taskGrid.services.observe('gridApi', gridApi => {
                if (!this.services.has('chart')) {
                    this._draw(container, taskGrid, gridApi);
                    this._resolveDrawn?.();
                }
            });
        }));
    }

    protected getModules(): IGanttModule[] {
        return this._getProps().modules;
    }

    protected async onInit(): Promise<void> {
        if (!this.modules.find('library')) {
            throw new Error('TaskGantt needs a library module: createLibraryModule() or createProLibraryModule({ Gantt }).');
        }
        this.lifecycle.waitUntil(new Promise<void>(resolve => this._resolveDrawn = resolve));
    }

    protected onDestroy(): void {
        this.events.dispatchEvent('onDestroyed');
        this._unsubscribes.forEach(unsubscribe => unsubscribe());
        this._datasetControl.parts.find('ribbon')?.reload();
        this._removeCellCommandsHook?.();
        if (this._removeCellCommandsHook && this._gridApi && !this._gridApi.isDestroyed()) {
            this._gridApi.refreshCells({ columns: [this._taskRuntime.getFieldMapping().subject], force: true });
        }
        this._isChartReady = false;
        this.services.destroy();
        this._overlay.destroy();
    }

    //the chart is provided before init so what observes it sets its templates and events first
    private _draw(container: HTMLElement, grid: IGrid<ITaskGridServiceMap>, gridApi: GridApi<IRecord>): void {
        const chart = this._createChart(grid);
        this._gridApi = gridApi;
        this.services.provide('grid', grid);
        this.services.provide('chart', chart, { onDestroy: () => chart.destructor() });
        this.hooks.chartConfig.apply(chart);
        chart.init(container);
        this._isChartReady = true;
        this._watchTaskRange();
        this._tasks.parse();
        this.events.dispatchEvent('onChartReady', chart);
        this._datasetControl.parts.find('ribbon')?.reload();
        this._removeCellCommandsHook = grid.cells.hooks.commands.add(this._onCellCommands, TASK_GRID_PRIORITY.gantt);
        gridApi.refreshCells({ columns: [this._taskRuntime.getFieldMapping().subject], force: true });
    }

    private _onCellCommands: GridCellCommandsHook = (result, { record, columnName }) => {
        if (columnName !== this._taskRuntime.getFieldMapping().subject || !this._taskRuntime.getProvider().getRecordsMap()[record.getRecordId()] || !this._schedule.getPlacement(record)) {
            return;
        }
        const label = this.getLabels(GANTT_LABELS).get('gantt.showTask');
        result.commands.push({ key: 'showOnTimeline', text: label, iconName: 'Timeline', iconOnly: true, onExecute: () => this._zooming.showTask(record) });
    };

    //every feature starts off until a part or module turns it on
    private _createChart(grid: IGrid<ITaskGridServiceMap>): GanttStatic {
        const chart = this.getLibrary().Gantt.getGanttInstance();
        chart.config.show_grid = false;
        chart.config.select_task = false;
        chart.config.details_on_dblclick = false;
        chart.config.show_unscheduled = true;
        chart.config.show_tasks_outside_timescale = true;
        chart.config.task_scroll_offset = 200;
        //otherwise every parse scrolls to the first task
        chart.config.initial_scroll = false;
        chart.config.show_links = false;
        chart.config.drag_links = false;
        chart.config.drag_move = false;
        chart.config.drag_resize = false;
        chart.config.drag_progress = false;
        chart.config.row_height = grid.settings.getDefaultRowHeight();
        chart.config.scale_height = grid.viewport.getHeaderHeight() || chart.config.scale_height;
        chart.config.layout = {
            css: GANTT_CONTAINER_CLASS,
            rows: [
                { cols: [{ view: 'timeline', scrollX: 'scrollHor', scrollY: 'scrollVer' }, { view: 'scrollbar', id: 'scrollVer' }] },
                { view: 'scrollbar', id: 'scrollHor' },
            ],
        };
        return chart;
    }

    private _getTimelineLimits(): IGanttSpan {
        const limits = this.getProps().timelineLimits;
        const start = (limits?.start ?? dayjs().subtract(DEFAULT_TIMELINE_LIMIT_YEARS, 'year')).toDate();
        const end = (limits?.end ?? dayjs().add(DEFAULT_TIMELINE_LIMIT_YEARS, 'year')).toDate();
        const tasks = this._getTaskRange();
        if (!tasks) {
            return { start, end };
        }
        return { start: tasks.start < start ? tasks.start : start, end: tasks.end > end ? tasks.end : end };
    }

    //called on every zoom and scroll step
    private _getTaskRange(): IGanttSpan | undefined {
        if (this._isTaskRangeStale) {
            const records = this._tasks.getTaskIds().map(taskId => this._tasks.getRecord(taskId)).filter((record): record is IRecord => !!record);
            this._taskRange = this._schedule.getRange(records);
            this._isTaskRangeStale = !this._isChartReady;
        }
        return this._taskRange;
    }

    private _watchTaskRange(): void {
        const provider = this._taskRuntime.getProvider();
        this._unsubscribes.push(
            provider.addEventListener('onRecordColumnValueChanged', this._invalidateTaskRange),
            provider.taskEvents.addEventListener('onTasksUpdated', this._invalidateTaskRange),
        );
    }

    private _invalidateTaskRange = (): void => {
        this._isTaskRangeStale = true;
    };

    private _onTasksParsed = (isFirstLoad: boolean): void => {
        this._isTaskRangeStale = true;
        if (isFirstLoad) {
            this._restoreZoomOnceSized();
        }
        this.events.dispatchEvent('onTasksParsed', isFirstLoad);
    };

    //a fit needs a viewport laid out with a width
    private _restoreZoomOnceSized(): void {
        const taskArea = this.services.find('chart')?.$task;
        if (!taskArea || this._timeline.getViewportWidth() > 0) {
            this._zooming.restore();
            return;
        }
        const observer = new ResizeObserver(() => {
            if (this._timeline.getViewportWidth() > 0) {
                observer.disconnect();
                this._zooming.restore();
            }
        });
        observer.observe(taskArea);
    }

    private _addCommands = (commands: IRibbonCommand[]): void => {
        const labels = this.getLabels(GANTT_LABELS);
        const isDisabled = !this._isChartReady;
        commands.push(
            { id: 'ganttZoomToFit', label: labels.get('gantt.zoomToFit'), icon: { name: 'ZoomToFit' }, disabled: isDisabled, onExecute: () => this._zooming.zoomToFit() },
            { id: 'ganttGoToToday', label: labels.get('gantt.goToToday'), icon: { name: 'GotoToday' }, disabled: isDisabled, onExecute: () => this._timeline.jumpToToday() },
        );
    };
}
