import { ReactNode, useEffect, useMemo } from "react";
import { useControlStateStore } from "@core";
import { useTaskRuntime } from "../../../adapters/dataset-control/context";
import { SplitSync } from "../../split";
import { ISplitComponents } from "../../ui/split";
import { TaskGanttUi } from "../../ui";

const DEFAULT_GANTT_SIZE = 60;

export interface ISplitProps {
    /** The grid first, then the Gantt. */
    children: [ReactNode, ReactNode];
    /** Where the Gantt's share of the width is kept per view, read once at mount. */
    stateKey?: string;
    /** The Gantt's share of the width, in percent, until the user resizes it. */
    defaultGanttSize?: number;
    components?: Partial<ISplitComponents>;
}

/** The grid and the Gantt side by side, resizable between them. */
export const Split = (props: ISplitProps) => {
    const taskRuntime = useTaskRuntime();
    const state = useControlStateStore(props.stateKey);
    const splitSync = useMemo(() => new SplitSync({ taskRuntime, state }), []);
    useEffect(() => () => splitSync.destroy(), []);

    return <TaskGanttUi.Split
        grid={props.children[0]}
        gantt={props.children[1]}
        ganttSize={splitSync.getGanttSize(props.defaultGanttSize ?? DEFAULT_GANTT_SIZE)}
        onGanttSizeChanged={size => splitSync.setGanttSize(size)}
        components={props.components} />;
};
