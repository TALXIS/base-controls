import { ICellRendererParams } from "ag-grid-community";
import { ITheme } from "@theme";
import { CellControl } from "../../../../../adapters/cell/control/CellControl";
import { ColumnControl } from "../../../../../adapters/cell/column-control/ColumnControl";
import { CellLoading } from "../../../../../adapters/cell/loading/CellLoading";
import { CellRoot } from "../../../../../adapters/cell/root/CellRoot";
import { ICellEditorComponents } from "./components";

export interface ICellEditorProps extends ICellRendererParams {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: ICellEditorComponents;
}

/** A cell of the grid while it is being edited, holding only the input. */
export const CellEditor = (props: ICellEditorProps) => {
    const components = props.components ?? {};

    return <CellRoot {...props} components={components} takesInput>
        <CellLoading components={components.loading}>
            <CellControl components={components.control}>
                <ColumnControl components={components.columnControl} />
            </CellControl>
        </CellLoading>
    </CellRoot>;
};
