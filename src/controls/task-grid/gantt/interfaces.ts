import type { GanttStatic } from "dhtmlx-gantt";
import type { IEventSubscriber, IRuntime, IRuntimeModule, IServiceLocator, IServiceRegistry, IStateStore, IHookPoint } from "@core";
import type { ILabels, ILabelSet, Labels } from "@labels";
import type { IGrid } from "@controls/grid";
import type { ITaskGridServiceMap } from "../services";
import type { ITaskRuntime } from "../runtime";
import type { IGanttSchedule } from "./schedule";
import type { IGanttSavedZoom, IGanttZooming } from "./zooming";
import type { IGanttTimeline } from "./timeline";
import type { IGanttDragging } from "./dragging";
import type { IGanttTasks } from "./tasks";
import type { IGanttTheme } from "./theme";
import type { IGanttOverlay } from "./overlay";
import type { ITaskGanttProps } from "./TaskGantt";
import type { ILibrary } from "./modules/library";

/** The modules a Gantt loaded by name, each adding its own entry. */
export interface IGanttModuleMap { }

/** A feature of the Gantt, loaded on every mount before the chart is drawn. */
export interface IGanttModule<TName extends keyof IGanttModuleMap = keyof IGanttModuleMap> extends IRuntimeModule<IGanttModuleMap, TName, IGantt> { }

export type IGanttModuleLocator = IServiceLocator<IGanttModuleMap>;

/** The services the modules provide, by augmenting this. */
export interface IGanttModuleServiceMap { }

/** What reaches the Gantt as it draws, and what its modules provide. */
export interface IGanttServiceMap extends IGanttModuleServiceMap {
    /** The chart, there from just before it is drawn; `isChartReady()` says when it is. */
    chart: GanttStatic;
    /** The grid beside the chart, there once both are drawn. */
    grid: IGrid<ITaskGridServiceMap>;
}

export type IGanttServiceRegistry = IServiceRegistry<IGanttServiceMap>;

/** The services there only once the chart, or the module adding them, is. */
export type IGanttDeferredService = keyof IGanttModuleServiceMap | 'chart' | 'grid';

export interface IGanttEvents {
    /** The chart is drawn with its services provided. */
    onChartReady: (chart: GanttStatic) => void;
    /** The chart's tasks were rebuilt from the grid's rows. */
    onTasksParsed: (isFirstLoad: boolean) => void;
    onDestroyed: () => void;
}

/** Sets the chart's config, templates and plugins before it is drawn. */
export type GanttChartConfigHook = (chart: GanttStatic) => void;

/** Something a module draws over the Gantt. */
export interface IGanttSurface {
    key: string;
    /** What it draws, or `null` while the module has nothing to show. */
    onRender: () => JSX.Element | null;
}

/** A hook over what the modules draw over the Gantt. */
export type GanttSurfacesHook = (surfaces: IGanttSurface[]) => void;

export interface IGanttHooks {
    /** Sets the chart's config, templates and plugins before it is drawn. */
    readonly chartConfig: IHookPoint<GanttChartConfigHook>;
    /** What the modules draw over the chart. */
    readonly surfaces: IHookPoint<GanttSurfacesHook>;
}

/** One mount of a `TaskGantt`: what its modules load on and its parts read. */
export interface IGantt extends IRuntime {
    readonly events: IEventSubscriber<IGanttEvents>;
    readonly services: IGanttServiceRegistry;
    readonly modules: IGanttModuleLocator;
    /** The styles the chart is drawn with. */
    readonly theme: IGanttTheme;
    /** How a task's record maps to the span its bar runs over. */
    readonly schedule: IGanttSchedule;
    /** What covers the chart while its tasks load. */
    readonly overlay: IGanttOverlay;
    /** The chart's tasks; empty until the chart is drawn. */
    readonly tasks: IGanttTasks;
    readonly timeline: IGanttTimeline;
    readonly zooming: IGanttZooming;
    readonly dragging: IGanttDragging;
    /** What the Gantt keeps per view. */
    readonly state: IStateStore;
    /** Whether the chart is drawn. */
    isChartReady(): boolean;
    /** Everything the modules draw over the chart, in order. */
    getSurfaces(): IGanttSurface[];
    /** The `TaskGantt`'s props as they are now. */
    getProps(): ITaskGanttProps;
    getTaskRuntime(): ITaskRuntime;
    getLabels<T extends Labels>(set: ILabelSet<T>): ILabels<T>;
    /** The build the chart is created from, there before any other module loads. */
    getLibrary(): ILibrary;
    readonly hooks: IGanttHooks;
    /** Redraws the chart, such as after a hook's answer changed. */
    render(): void;
}

declare module "@controls/dataset-control/modules/user-queries/interfaces" {
    interface IUserQuerySavedValueMap {
        ganttZoom: IGanttSavedZoom;
        /** The Gantt's share of `TaskGantt.Split`'s width, in percent. */
        ganttSplitSize: number;
    }
}

declare module "@controls/dataset-control/runtime/interfaces" {
    interface IDatasetControlControlMap {
        /** The `TaskGantt` in the body, while one is drawn. */
        gantt: IGantt;
    }
}
