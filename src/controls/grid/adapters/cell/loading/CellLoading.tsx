import { useGridCell } from "../root/context";
import { ICellLoadingComponents } from "../../../ui/cell/loading";
import { GridUi } from "../../../ui";

export interface ICellLoadingProps {
    children?: React.ReactNode;
    components?: Partial<ICellLoadingComponents>;
}

/** What a cell shows while it is waiting, in place of whatever is wrapped in this. */
export const CellLoading = (props: ICellLoadingProps) => {
    const cell = useGridCell();

    return <GridUi.Cell.Loading isLoading={cell.isLoading()} components={props.components}>{props.children}</GridUi.Cell.Loading>;
};
