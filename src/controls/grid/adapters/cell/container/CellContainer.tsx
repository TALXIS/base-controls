import { ICellContainerComponents } from "../../../ui/cell/container";
import { useGridCell } from "../root/context";
import { CellContainerProvider } from "./context";
import { GridUi } from "../../../ui";

export interface ICellContainerProps {
    children?: React.ReactNode;
    components?: Partial<ICellContainerComponents>;
}

/** The element a cell's content is drawn in, and the surface it is drawn on. */
export const CellContainer = (props: ICellContainerProps) => {
    //called only to throw outside a cell root
    useGridCell();

    //what is inside a cell and what wraps one are not interchangeable
    return <CellContainerProvider value={true}>
        <GridUi.Cell.Container components={props.components}>{props.children}</GridUi.Cell.Container>
    </CellContainerProvider>;
};
