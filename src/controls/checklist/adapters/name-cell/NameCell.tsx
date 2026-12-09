import { ICellRendererParams } from "ag-grid-community";
import { IRecord } from "@talxis/client-libraries";
import { IGridValueRenderer, Grid, useGridModule } from "@controls/grid";
import { INameCellComponents as IUiNameCellComponents } from "../../ui/name-cell";
import { INameCellComponents } from "./components";
import { ChecklistUi } from "../../ui";

export interface INameCellProps extends ICellRendererParams<IRecord> {
    components?: INameCellComponents;
}

const NameValue = (props: IGridValueRenderer & { nameComponents?: Partial<IUiNameCellComponents> }) => {
    const { nameComponents, ...valueProps } = props;
    const checkList = useGridModule('checklist');
    const isCompleted = checkList.isCompleted(valueProps.parameters.Record.raw);
    return <Grid.ValueRenderer {...valueProps} components={{ ...valueProps.components, onRender: containerProps => <ChecklistUi.NameCell {...containerProps} isCompleted={isCompleted} components={nameComponents} /> }} />;
};

/** The cell of an item's name, struck through once the item is finished. */
export const NameCell = (props: INameCellProps) => {
    const { name, ...components } = props.components ?? {};
    const onRenderValue = components.columnControl?.onRender ?? ((controlProps, defaultRender) => defaultRender(controlProps));

    //an override of the column's control still gets the struck-through name as its default
    const onRenderControl = (controlProps: IGridValueRenderer) => onRenderValue(controlProps, valueProps => <NameValue {...valueProps} nameComponents={name} />);

    return <Grid.Cell.Field record={props.data!} name={props.colDef!.colId!}>
        <Grid.Cell.Renderer {...props} components={{ ...components, columnControl: { onRender: onRenderControl } }} />
    </Grid.Cell.Field>;
};
