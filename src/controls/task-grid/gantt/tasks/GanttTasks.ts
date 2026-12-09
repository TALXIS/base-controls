import { HookRegistry, IHookPoint } from "@core";
import type { GanttStatic, Task } from "dhtmlx-gantt";
import type { GridApi, IRowNode } from "ag-grid-community";
import type { IRecord } from "@talxis/client-libraries";
import type { ITaskDataProviderEvents } from "../../runtime/provider";
import type { ITaskRuntime } from "../../runtime";
import type { IGantt } from "../interfaces";
import { GANTT_TASK_DONE_CLASS, GANTT_TASK_INACTIVE_CLASS, GANTT_TASK_LOCKED_CLASS, GANTT_TASK_SAVING_CLASS, GANTT_TASK_SAVING_LOCKED_CLASS, GANTT_TASK_STARTED_CLASS, GANTT_TASK_SUMMARY_CLASS, setTaskIndexResolver } from "../chart";
import type { IGanttSchedule } from "../schedule";
import { GanttTaskMotion } from "./GanttTaskMotion";

export interface IGanttTasksHooks {
    /** Each task as it is handed to the chart. */
    readonly task: IHookPoint<GanttTaskHook>;
    /** The class names of each bar. */
    readonly taskClass: IHookPoint<GanttTaskClassHook>;
    /** The class names of each task's row. */
    readonly rowClass: IHookPoint<GanttRowClassHook>;
}

/** The chart's tasks: exactly the rows the grid displays, in its order and at its row heights. */
export interface IGanttTasks {
    getRecord(taskId: string): IRecord | undefined;
    /** Whether the task's record is locked against edits, as the grid beside it decides. */
    isLocked(taskId: string): boolean;
    /** Whether the task is in a chain whose save has started, so a change to it would race the save. */
    isInSavingChain(taskId: string): boolean;
    /** Whether the task is in a chain whose save has run long enough to show. */
    isSaving(taskId: string): boolean;
    /** The displayed tasks, top down. */
    getTaskIds(): string[];
    readonly hooks: IGanttTasksHooks;
    /** Rebuilds every task, such as after what a task hook reads has changed. */
    parse(): void;
}

export interface IGanttTaskHookParameters {
    record: IRecord;
}

/** Changes a task's fields such as `color`, `type` or `readonly` before the chart draws it. */
export type GanttTaskHook = (task: Task, parameters: IGanttTaskHookParameters) => void;

export interface IGanttTaskClassHookParameters {
    record: IRecord;
    task: Task;
}

/** Adds to the class names of a task's bar or row. */
export type GanttTaskClassHook = (classNames: string[], parameters: IGanttTaskClassHookParameters) => void;

export type GanttRowClassHook = (classNames: string[], parameters: IGanttTaskClassHookParameters) => void;

const SUMMARY_BAR_HEIGHT = 12;
/** How tall a task's bar is drawn, other than a summary's. */
export const TASK_BAR_HEIGHT = 20;

export interface IGanttTasksParameters {
    gantt: IGantt;
    onParsed: (isFirstLoad: boolean) => void;
}

export class GanttTasks implements IGanttTasks {
    private _gantt: IGantt;
    private _taskRuntime: ITaskRuntime;
    private _schedule: IGanttSchedule;
    private _onParsed: (isFirstLoad: boolean) => void;
    private _taskIds: string[] = [];
    private _taskIndexes = new Map<string, number>();
    private _isFirstLoad = true;
    private _scheduledFrame?: number;
    private _pendingUpdates = new Map<string, IRecord>();
    private _scheduledUpdateFrame?: number;
    private _motion?: GanttTaskMotion;
    public readonly hooks = {
        task: new HookRegistry<GanttTaskHook>(),
        taskClass: new HookRegistry<GanttTaskClassHook>(),
        rowClass: new HookRegistry<GanttRowClassHook>(),
    };

    constructor(parameters: IGanttTasksParameters) {
        this._gantt = parameters.gantt;
        this._taskRuntime = parameters.gantt.getTaskRuntime();
        this._schedule = parameters.gantt.schedule;
        this._onParsed = parameters.onParsed;
        this._gantt.services.observe('chart', this._onChart);
    }

    private _onChart = (chart: GanttStatic): (() => void) => {
        const gridApi = this._gridApi;
        const provider = this._taskRuntime.getProvider();
        this._motion = new GanttTaskMotion(chart);
        chart.templates.task_class = (_start: Date, _end: Date, task: Task) => this._getTaskClass(task);
        chart.templates.task_row_class = (_start: Date, _end: Date, task: Task) => this._getRowClass(task);
        //the grid beside it shows each task's name on the same row
        chart.templates.task_text = () => '';
        setTaskIndexResolver(chart, taskId => this._taskIndexes.get(taskId) ?? -1);
        gridApi.addEventListener('modelUpdated', this._scheduleParse);
        const removers = [
            () => !gridApi.isDestroyed() && gridApi.removeEventListener('modelUpdated', this._scheduleParse),
            provider.addEventListener('onRecordColumnValueChanged', this._onRecordColumnValueChanged),
            provider.taskEvents.addEventListener('onTasksUpdated', this._onTasksUpdated),
            this._taskRuntime.services.get('savingChains').events.addEventListener('onChainsChanged', this._onSavingChainsChanged),
        ];
        return () => {
            this._cancelScheduledParse();
            if (this._scheduledUpdateFrame !== undefined) {
                cancelAnimationFrame(this._scheduledUpdateFrame);
            }
            removers.forEach(remove => remove());
        };
    };

    public getRecord(taskId: string): IRecord | undefined {
        return this._taskRuntime.getProvider().getRecordsMap()[taskId];
    }

    public isLocked(taskId: string): boolean {
        return this._taskRuntime.isTaskLocked(taskId);
    }

    public isInSavingChain(taskId: string): boolean {
        return this._taskRuntime.services.get('savingChains').isTaskLocked(taskId);
    }

    public isSaving(taskId: string): boolean {
        return this._taskRuntime.services.get('savingChains').isTaskSaving(taskId);
    }

    public getTaskIds(): string[] {
        return this._taskIds;
    }

    public parse(): void {
        this._cancelScheduledParse();
        if (!this._gantt.isChartReady() || this._gridApi.isDestroyed()) {
            return;
        }
        const tasks: Task[] = [];
        const branchSizes = new Map<string | undefined, number>();
        this._taskIndexes = new Map();
        for (let index = 0; index < this._gridApi.getDisplayedRowCount(); index++) {
            const node = this._gridApi.getDisplayedRowAtIndex(index);
            if (!node?.data) {
                continue;
            }
            const task = this._toTask(node.data, node);
            //nested as in the grid since the chart slows with branch size
            const parentId = this._getDisplayedParentId(node);
            const branchIndex = branchSizes.get(parentId) ?? 0;
            branchSizes.set(parentId, branchIndex + 1);
            this._taskIndexes.set(String(task.id), branchIndex);
            tasks.push({ ...task, parent: parentId, open: true });
        }
        const motion = this._motion!;
        const before = this._isFirstLoad ? new Map() : motion.capture(this._taskIds);
        this._taskIds = tasks.map(task => String(task.id));
        this._chart.batchUpdate(() => {
            this._chart.clearAll();
            this._chart.parse({ data: tasks });
        });
        motion.play(before);
        this._onParsed(this._isFirstLoad);
        this._isFirstLoad = false;
    }

    private _getTaskClass(task: Task): string {
        const record = this.getRecord(String(task.id));
        if (!record) {
            return '';
        }
        const classNames = this._isSummary(record.getRecordId()) ? [GANTT_TASK_SUMMARY_CLASS] : [];
        //a summary's end caps fill as its progress reaches them
        if ((task.progress ?? 0) > 0) {
            classNames.push(GANTT_TASK_STARTED_CLASS);
        }
        if ((task.progress ?? 0) >= 1) {
            classNames.push(GANTT_TASK_DONE_CLASS);
        }
        if (!this._taskRuntime.getProvider().isRecordActive(record.getRecordId())) {
            classNames.push(GANTT_TASK_INACTIVE_CLASS);
        }
        if (this.isLocked(record.getRecordId())) {
            classNames.push(GANTT_TASK_LOCKED_CLASS);
        }
        if (this.isInSavingChain(record.getRecordId())) {
            classNames.push(GANTT_TASK_SAVING_LOCKED_CLASS);
        }
        if (this.isSaving(record.getRecordId())) {
            classNames.push(GANTT_TASK_SAVING_CLASS);
        }
        this.hooks.taskClass.apply(classNames, { record, task });
        return classNames.join(' ');
    }

    private _getRowClass(task: Task): string {
        const record = this.getRecord(String(task.id));
        if (!record) {
            return '';
        }
        const classNames: string[] = [];
        this.hooks.rowClass.apply(classNames, { record, task });
        return classNames.join(' ');
    }

    //AG Grid fires it once per batched change
    private _scheduleParse = (): void => {
        this._scheduledFrame ??= requestAnimationFrame(() => this.parse());
    };

    private _cancelScheduledParse(): void {
        if (this._scheduledFrame !== undefined) {
            cancelAnimationFrame(this._scheduledFrame);
            this._scheduledFrame = undefined;
        }
    }

    private _onSavingChainsChanged = (taskIds: string[]): void => {
        this._chart.batchUpdate(() => taskIds.forEach(taskId => this._chart.isTaskExists(taskId) && this._chart.refreshTask(taskId)));
    };

    //a task hook may read any column
    private _onRecordColumnValueChanged = (record: IRecord): void => {
        this._scheduleUpdate([record]);
    };

    private _onTasksUpdated: ITaskDataProviderEvents['onTasksUpdated'] = records => {
        this._scheduleUpdate(records);
    };

    //a change writing both dates would otherwise draw the task between the two writes
    private _scheduleUpdate(records: IRecord[]): void {
        records.forEach(record => this._pendingUpdates.set(record.getRecordId(), record));
        this._scheduledUpdateFrame ??= requestAnimationFrame(() => {
            this._scheduledUpdateFrame = undefined;
            const pending = [...this._pendingUpdates.values()];
            this._pendingUpdates.clear();
            this._updateTasks(pending);
        });
    }

    private _updateTasks(records: IRecord[]): void {
        const motion = this._motion!;
        const before = motion.capture(records.map(record => record.getRecordId()));
        this._chart.batchUpdate(() => {
            for (const record of records) {
                const taskId = record.getRecordId();
                if (!this._chart.isTaskExists(taskId)) {
                    continue;
                }
                const task = this._chart.getTask(taskId);
                Object.assign(task, this._toTask(record, this._gridApi.getRowNode(taskId)));
                this._chart.updateTask(taskId);
            }
        });
        motion.play(before);
    }

    private _toTask(record: IRecord, node?: IRowNode<IRecord>): Task {
        const taskId = record.getRecordId();
        const placement = this._schedule.getPlacement(record);
        const [start, end] = placement?.kind === 'span' ? [placement.span.start, placement.span.end] : [placement?.date, placement?.date];
        const task = {
            id: taskId,
            text: record.getNamedReference().name ?? '',
            start_date: start,
            end_date: end,
            unscheduled: !placement,
            progress: this._getProgress(record),
            row_height: node?.rowHeight ?? undefined,
            //a summary on a single date is a diamond the size of any other
            bar_height: this._isSummary(taskId) && placement?.kind !== 'milestone' ? SUMMARY_BAR_HEIGHT : TASK_BAR_HEIGHT,
            type: placement?.kind === 'milestone' ? 'milestone' : 'task',
        } as Task;
        this.hooks.task.apply(task, { record });
        return task;
    }

    //rows come parent first so a displayed parent is already indexed
    private _getDisplayedParentId(node: IRowNode<IRecord>): string | undefined {
        const parentId = this._taskRuntime.isFlatList() ? undefined : node.parent?.data?.getRecordId();
        return parentId !== undefined && this._taskIndexes.has(parentId) ? parentId : undefined;
    }

    //a parent is drawn as a slim bar over its own dates
    private _isSummary(taskId: string): boolean {
        return !this._taskRuntime.isFlatList() && this._taskRuntime.getProvider().getRecordTree().view.hasChildren(taskId);
    }

    private _getProgress(record: IRecord): number {
        const columnName = this._taskRuntime.getFieldMapping().percentComplete;
        return columnName ? (Number(record.getValue(columnName)) || 0) / 100 : 0;
    }

    private get _chart(): GanttStatic {
        return this._gantt.services.get('chart');
    }

    private get _gridApi(): GridApi<IRecord> {
        return this._gantt.services.get('grid').services.get('gridApi');
    }
}
