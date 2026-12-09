import { ICellRendererParams } from "ag-grid-community";
import { ITheme } from "@theme";
import { CellCommands } from "../commands/CellCommands";
import { CellContainer } from "../container/CellContainer";
import { CellControl } from "../control/CellControl";
import { ColumnControl } from "../column-control/ColumnControl";
import { FieldError } from "../field-error/FieldError";
import { CellLoading } from "../loading/CellLoading";
import { LockIcon } from "../lock-icon/LockIcon";
import { CellRoot } from "../root/CellRoot";
import { CellThemeAdapter } from "../theme/CellThemeAdapter";
import { ResizeGrip } from "../resize-grip/ResizeGrip";
import { hasResizeGrip } from "../resize-grip/hasResizeGrip";
import { IGridCellRendererComponents } from "./components";

export interface ICellRendererProps extends ICellRendererParams {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: IGridCellRendererComponents;
}

/** A cell of the grid: what it draws, what it says about it, and what it offers to do. */
export const CellRenderer = (props: ICellRendererProps) => {
    const components = props.components ?? {};
    const content = <CellContainer components={components.container}>
        <CellLoading components={components.loading}>
            <LockIcon components={components.lockIcon} />
            <CellControl components={components.control}>
                <ColumnControl components={components.columnControl} />
            </CellControl>
            <CellCommands components={components.commands} />
            <FieldError components={components.fieldError} />
        </CellLoading>
    </CellContainer>;

    return <CellRoot {...props}>
        <CellThemeAdapter theme={props.theme}>
            {hasResizeGrip(props.colDef)
                ? <ResizeGrip components={components.resizeGrip}>{content}</ResizeGrip>
                : content}
        </CellThemeAdapter>
    </CellRoot>;
};
