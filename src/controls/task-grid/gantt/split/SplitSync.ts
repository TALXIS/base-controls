import type { GanttStatic } from "dhtmlx-gantt";
import type { ColDef } from "ag-grid-community";
import type { IRecord } from "@talxis/client-libraries";
import type { IGrid, IGridAgGridInitialOptions } from "@controls/grid";
import type { IStateStore } from "@core";
import type { ITaskRuntime } from "../../runtime";
import { TASK_GRID_PRIORITY } from "../../priorities";
import type { IGantt } from "../interfaces";
import { ScrollSync } from "./ScrollSync";
import { HoverSync } from "./HoverSync";

const GANTT_SIZE_STATE_KEY = 'ganttSize';

export interface ISplitSyncParameters {
    taskRuntime: ITaskRuntime;
    /** Where the Split keeps the Gantt's share of the width. */
    state: IStateStore;
}

/** Keeps the grid and the Gantt beside it lined up and scrolled together. */
export class SplitSync {
    private _taskRuntime: ITaskRuntime;
    private _state: IStateStore;
    private _grid?: IGrid;
    private _scrollSync?: ScrollSync;
    private _hoverSync?: HoverSync;
    private _removers: (() => void)[];

    //made with the grid, before AG Grid reads its options
    constructor(parameters: ISplitSyncParameters) {
        this._taskRuntime = parameters.taskRuntime;
        this._state = parameters.state;
        const datasetControl = this._taskRuntime.services.get('datasetControl');
        this._removers = [
            datasetControl.modules.observe('userQueries', userQueries => userQueries.saveWithView('ganttSplitSize', () => this._state.get<number>(GANTT_SIZE_STATE_KEY))),
            datasetControl.parts.observe('grid', this._onGridAvailable),
            datasetControl.parts.observe('gantt', this._onGanttAvailable),
        ];
    }

    /** The Gantt's share of the width in percent, from this session or else the saved view. */
    public getGanttSize(defaultSize: number): number {
        return this._state.get<number>(GANTT_SIZE_STATE_KEY) ?? this._taskRuntime.getView()?.data?.ganttSplitSize ?? defaultSize;
    }

    public setGanttSize(size: number): void {
        this._state.set(GANTT_SIZE_STATE_KEY, size);
    }

    public destroy(): void {
        this._removers.forEach(remove => remove());
    }

    private _onGridAvailable = (grid: IGrid): (() => void) => {
        this._grid = grid;
        grid.hooks.agGridInitialOptions.add(this._onAgGridInitialOptions);
        grid.services.get('columns').hooks.columnDefinitions.add(this._onColumnDefinitions, TASK_GRID_PRIORITY.tree + 1);
        return () => {
            this._destroySync();
            this._grid = undefined;
        };
    };

    private _onGanttAvailable = (gantt: IGantt): (() => void) => {
        gantt.events.addEventListener('onChartReady', this._onChartReady);
        return this._destroySync;
    };

    //the chart is drawn only once the grid has an api
    private _onChartReady = (chart: GanttStatic): void => {
        this._destroySync();
        const gridScroller = this._grid?.services.find('gridApi') && this._grid.services.get('viewport').getScrollElement();
        if (gridScroller) {
            this._scrollSync = new ScrollSync(chart, gridScroller);
            const gridRoot = gridScroller.closest<HTMLElement>('.ag-root-wrapper');
            this._hoverSync = gridRoot ? new HoverSync(chart, gridRoot) : undefined;
        }
    };

    private _destroySync = (): void => {
        this._scrollSync?.destroy();
        this._scrollSync = undefined;
        this._hoverSync?.destroy();
        this._hoverSync = undefined;
    };

    private _onAgGridInitialOptions = (result: IGridAgGridInitialOptions): void => {
        result.options.suppressGroupRowsSticky = true;
    };

    private _onColumnDefinitions = (columnDefs: ColDef<IRecord>[]): void => {
        const subjectColDef = columnDefs.find(colDef => colDef.colId === this._taskRuntime.getFieldMapping().subject);
        if (subjectColDef) {
            subjectColDef.pinned = null;
        }
    };
}
