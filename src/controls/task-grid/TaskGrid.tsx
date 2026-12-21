import { useMemo } from "react";
import { Grid, IGridModule } from "@controls/grid";
import { ITaskGridProps } from "./interfaces";
import { useDatasetControl } from "@controls/dataset-control/adapters/root/context";
import { useTaskRuntime } from "./adapters/dataset-control/context";
import { createTaskTreeModule } from "./runtime/tree/createTaskTreeModule";

/** The tasks of a `TaskGrid.DatasetControl`, drawn as a tree in its body. */
export const TaskGridRoot = (props: ITaskGridProps) => {
    const runtime = useTaskRuntime();
    const datasetControl = useDatasetControl();

    const { defaultExpandedLevel, ...gridProps } = props;
    const modules = useMemo((): IGridModule[] => [createTaskTreeModule(runtime, datasetControl.getViewStateStore(), defaultExpandedLevel), ...(props.modules ?? []).filter(module => module.name !== 'editing' || runtime.isEditingEnabled())], []);

    return <Grid.ClientSide enableZebra={false} enableOptionSetColors {...gridProps} modules={modules} />;
};
