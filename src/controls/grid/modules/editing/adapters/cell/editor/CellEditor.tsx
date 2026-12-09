import { ICellRendererParams } from "ag-grid-community";
import { ITheme } from "@theme";
import { CellContainer } from "../../../../../adapters/cell/container/CellContainer";
import { CellControl } from "../../../../../adapters/cell/control/CellControl";
import { ColumnControl } from "../../../../../adapters/cell/column-control/ColumnControl";
import { CellLoading } from "../../../../../adapters/cell/loading/CellLoading";
import { CellRoot } from "../../../../../adapters/cell/root/CellRoot";
import { CellThemeAdapter } from "../../../../../adapters/cell/theme/CellThemeAdapter";
import { ResizeGrip } from "../../../../../adapters/cell/resize-grip/ResizeGrip";
import { hasResizeGrip } from "../../../../../adapters/cell/resize-grip/hasResizeGrip";
import { ICellEditorComponents } from "./components";

export interface ICellEditorProps extends ICellRendererParams {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: ICellEditorComponents;
}

/** A cell of the grid while it is being edited, holding only the input. */
export const CellEditor = (props: ICellEditorProps) => {
    const components = props.components ?? {};
    const content = <CellContainer components={components.container}>
        <CellLoading components={components.loading}>
            <CellControl components={components.control}>
                <ColumnControl components={components.columnControl} />
            </CellControl>
        </CellLoading>
    </CellContainer>;

    return <CellRoot {...props} takesInput>
        <CellThemeAdapter theme={props.theme}>
            {hasResizeGrip(props.colDef)
                ? <ResizeGrip components={components.resizeGrip}>{content}</ResizeGrip>
                : content}
        </CellThemeAdapter>
    </CellRoot>;
};
