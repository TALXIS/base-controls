import { useGridCell } from "../root/context";
import { ICellControlComponents } from "../../../ui/cell/control";
import { GridUi } from "../../../ui";

export interface ICellControlProps {
    components?: Partial<ICellControlComponents>;
    children?: React.ReactNode;
}

/** The room a cell's value is drawn in, between the cell's edges and its commands, error and lock. */
export const CellControl = (props: ICellControlProps) => {
    const cell = useGridCell();

    return <GridUi.Cell.Control alignment={cell.getAlignment()} components={props.components}>{props.children}</GridUi.Cell.Control>;
};
