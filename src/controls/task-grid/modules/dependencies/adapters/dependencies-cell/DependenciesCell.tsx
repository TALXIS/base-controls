import { useDatasetControlModule } from "@controls/dataset-control";
import { useOpenErrorDialog } from "@pcf";
import { ErrorBoundary } from "@core";
import { ErrorMessageBar } from "@ui";
import { Grid, IGridCellParams, useGridCell, useGridField } from "@controls/grid";
import { PREDECESSORS_COLUMN_NAME } from "../../constants";
import { DependenciesUiCount } from "../../ui";

const DependenciesCellCount = () => {
    const cell = useGridCell();
    const field = useGridField();
    const dependencies = useDatasetControlModule('dependencies');
    const openErrorDialog = useOpenErrorDialog();
    const direction = cell.getColumnName() === PREDECESSORS_COLUMN_NAME ? 'predecessors' : 'successors';
    const count = (field?.getValue() ?? []).length;
    return <ErrorBoundary error={dependencies.getError()} fallback={error => <ErrorMessageBar {...error} onOpenDetails={openErrorDialog} />}>
        <DependenciesUiCount direction={direction} count={count} components={dependencies.components.count} />
    </ErrorBoundary>;
};

/** A dependencies cell counting the tasks this one waits on or that wait on it. */
export const DependenciesCell = (props: IGridCellParams) => {
    return <Grid.Cell.Field record={props.data!} name={props.colDef!.colId!}>
        <Grid.Cell.Renderer {...props} components={{ columnControl: { onRender: () => <DependenciesCellCount /> } }} />
    </Grid.Cell.Field>;
};
