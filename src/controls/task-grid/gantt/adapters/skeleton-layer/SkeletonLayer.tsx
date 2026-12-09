import { useEffect, useState } from "react";
import type { IGrid } from "@controls/grid";
import { useGantt } from "../../context";
import { ISkeletonComponents } from "../../ui/skeleton";
import { TaskGanttUi } from "../../ui";

export interface ISkeletonLayerProps {
    components?: Partial<ISkeletonComponents>;
}

/** Covers the chart with the skeleton until it is drawn. */
export const SkeletonLayer = (props: ISkeletonLayerProps) => {
    const gantt = useGantt();
    const [grid, setGrid] = useState<IGrid>();

    useEffect(() => gantt.getTaskRuntime().services.get('datasetControl').parts.observe('grid', grid => grid.services.observe('gridApi', () => {
        setGrid(grid);
        return () => setGrid(undefined);
    })), []);

    if (gantt.services.find('chart')) {
        return null;
    }
    return <TaskGanttUi.Skeleton components={props.components} rowHeight={grid?.services.get('settings').getDefaultRowHeight()} scaleHeight={grid?.services.get('viewport').getHeaderHeight() || undefined} />;
};
