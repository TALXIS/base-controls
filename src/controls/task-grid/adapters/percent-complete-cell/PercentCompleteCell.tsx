import { IGridValueRenderer, Grid, useGridField } from "@controls/grid";
import { ICellRendererParams } from "ag-grid-community";
import { IRecord } from "@talxis/client-libraries";
import { ICellProgressComponents } from "../../ui/percent-complete-cell/progress";
import { IPercentCompleteCellComponents } from "./components";
import { TaskGridUi } from "../../ui";

export interface IPercentCompleteCellProps extends ICellRendererParams<IRecord> {
    components?: IPercentCompleteCellComponents;
}

interface IPercentCompleteProgressProps {
    components?: Partial<ICellProgressComponents>;
}

const PercentCompleteProgress = (props: IPercentCompleteProgressProps) => {
    const field = useGridField();
    return <TaskGridUi.PercentCompleteCell.Progress value={field?.getValue() ?? 0} components={props.components} />;
};

/** The percent complete cell, a progress bar edited as a number. */
export const PercentCompleteCell = (props: IPercentCompleteCellProps) => {
    const { progress, ...components } = props.components ?? {};
    const onRenderEditor = components.columnControl?.onRender ?? ((controlProps, defaultRender) => defaultRender(controlProps));

    const onRenderControl = (controlProps: IGridValueRenderer, defaultRender: (controlProps: IGridValueRenderer) => JSX.Element | null) => {
        return controlProps.parameters.CellType.raw === 'editor' ? onRenderEditor(controlProps, defaultRender) : <PercentCompleteProgress components={progress} />;
    };

    return <Grid.Cell.Field record={props.data!} name={props.colDef!.colId!}>
        <Grid.Cell.Renderer {...props} components={{ ...components, columnControl: { onRender: onRenderControl } }} />
    </Grid.Cell.Field>;
};
