import { useTheme } from "@theme";
import { Fragment, useEffect, useLayoutEffect, useMemo, useRef } from "react";

import type { Dayjs } from "dayjs";
import { useControlStateStore, useEventEmitter, useLatest, useRerender } from "@core";
import { useLabelsService } from "@labels";
import { useDatasetControl } from "@controls/dataset-control/adapters/root";
import { RuntimeHost, useRuntime } from "@controls/runtime-host";
import { useTaskRuntime } from "../adapters/dataset-control/context";
import { GanttRuntime } from "./runtime";
import { GanttContext } from "./context";
import type { IGantt, IGanttEvents, IGanttModule } from "./interfaces";
import type { IGanttThemeEvents } from "./theme";
import { OverlayLayer } from "./adapters/overlay-layer";
import { SkeletonLayer } from "./adapters/skeleton-layer";
import { IChartComponents } from "./ui/chart";
import type { IOverlayComponents } from "./ui/overlay";
import { ISkeletonComponents } from "./ui/skeleton";
import { getTaskGanttStyles } from "./styles";
import { TaskGanttUi } from "./ui";

export interface ITaskGanttProps {
    /** Read once, at mount; must include a library module. */
    modules: IGanttModule[];
    /** Where the zoom is kept per view, read once at mount. */
    stateKey?: string;
    /** How far the timeline scrolls (default today ± 25 years), widened to fit the tasks. */
    timelineLimits?: { start?: Dayjs; end?: Dayjs };
    components?: ITaskGanttComponents;
    /** Called with the runtime of each mount, before its init; add hooks and subscribe here. */
    onSetup?: (gantt: IGantt) => void;
    /** Called once per mount when the control has loaded and is drawn. */
    onReady?: (gantt: IGantt) => void;
}

/** The replaceable pieces of the Gantt, by the part they belong to. */
export interface ITaskGanttComponents {
    /** The area the chart is drawn into. */
    chart?: Partial<IChartComponents>;
    /** The cover the `overlay` service shows over the chart. */
    overlay?: Partial<IOverlayComponents>;
    /** What covers the chart until it is drawn. */
    skeleton?: Partial<ISkeletonComponents>;
}

/** The tasks of a `TaskGrid.DatasetControl` on a timeline, row for row with the `TaskGrid`. */
export const TaskGanttRoot = (props: ITaskGanttProps) => {
    const taskRuntime = useTaskRuntime();
    const state = useControlStateStore(props.stateKey);
    const propsRef = useLatest(props);
    const labelsServiceRef = useLatest(useLabelsService());
    const styles = useMemo(() => getTaskGanttStyles(), []);

    const createRuntime = () => new GanttRuntime({ taskRuntime, state, getLabelsService: () => labelsServiceRef.current, getProps: () => propsRef.current });
    const placeholder = { onRender: () => <TaskGanttUi.Skeleton components={props.components?.skeleton} /> };

    return <RuntimeHost.Root<GanttRuntime> createRuntime={createRuntime} onSetup={gantt => propsRef.current.onSetup?.(gantt)} onReady={gantt => propsRef.current.onReady?.(gantt)} className={styles.runtime} components={{ placeholder }}>
        <GanttMount {...props} />
    </RuntimeHost.Root>;
};

/** One mount of the Gantt: the chart, drawn once its modules have loaded. */
const GanttMount = (props: ITaskGanttProps) => {
    const gantt = useRuntime<GanttRuntime>();
    const datasetControl = useDatasetControl();
    //after the commit: the header's zoom slider sets its state when the Gantt arrives
    useLayoutEffect(() => datasetControl.controls.provide('gantt', gantt), []);
    const containerRef = useRef<HTMLDivElement>(null);
    const theme = useTheme();
    const { rerender } = useRerender();
    const isChartReady = gantt.isChartReady();
    const stylesVersion = gantt.theme.getVersion();
    const moduleStyles = useMemo(() => gantt.theme.getStyles(theme), [theme, stylesVersion]);

    useEventEmitter<IGanttEvents>(gantt.events, 'onChartReady', rerender);
    useEventEmitter<IGanttThemeEvents>(gantt.theme.events, 'onStylesChanged', rerender);

    useEffect(() => gantt.mount(containerRef.current!), []);

    return <GanttContext.Provider value={gantt}>
        <TaskGanttUi.Chart chartRef={containerRef} moduleStyles={moduleStyles} components={props.components?.chart}>
            {isChartReady && gantt.getSurfaces().map(surface => <Fragment key={surface.key}>{surface.onRender()}</Fragment>)}
            <OverlayLayer components={props.components?.overlay} />
            <SkeletonLayer components={props.components?.skeleton} />
        </TaskGanttUi.Chart>
    </GanttContext.Provider>;
};
