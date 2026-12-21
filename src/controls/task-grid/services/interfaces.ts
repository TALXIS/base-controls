import type { IGridServiceRegistry, IGridServiceMap } from "@controls/grid";
import type { ITaskExpansion } from "../runtime/tree";

/** The grid's services as a task grid has them. */
export interface ITaskGridServiceMap extends IGridServiceMap {
    /** Which tasks are expanded. */
    taskExpansion: ITaskExpansion;
}

export type ITaskGridServiceRegistry = IGridServiceRegistry<ITaskGridServiceMap>;
