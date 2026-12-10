import { CellCommands } from "../commands/CellCommands";
import { CellLoading } from "../loading/CellLoading";
import { CellRoot } from "../root/CellRoot";
import { ICellRendererParams } from "ag-grid-community";
import { ITheme } from "@theme";
import { IGridCellRendererComponents } from "../renderer/components";

export interface IEmptyRendererProps extends ICellRendererParams {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: Pick<IGridCellRendererComponents, 'resizeGrip' | 'container' | 'loading' | 'commands'>;
}

/** A cell of the grid's own with no value in it: what a cell is without the field parts. */
export const EmptyRenderer = (props: IEmptyRendererProps) => {
    const components = props.components ?? {};

    return <CellRoot {...props} components={components}>
        <CellLoading components={components.loading}>
            <CellCommands components={components.commands} />
        </CellLoading>
    </CellRoot>;
};
