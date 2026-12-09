import { ICellRendererParams } from "ag-grid-community";
import { ITheme } from "@theme";
import { CellRoot } from "../../../../adapters/cell/root/CellRoot";
import { CellThemeAdapter } from "../../../../adapters/cell/theme/CellThemeAdapter";
import { CellContainer } from "../../../../adapters/cell/container/CellContainer";
import { EmptyRenderer } from "../../../../adapters/cell/empty-renderer/EmptyRenderer";
import { RecordLockIcon } from "../record-lock-icon/RecordLockIcon";
import { ILockIndicatorCellComponents } from "./components";

export interface ILockIndicatorCellProps extends ICellRendererParams {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: ILockIndicatorCellComponents;
}

/** The cell a row says in that its record is locked as a whole. */
export const LockIndicatorCell = (props: ILockIndicatorCellProps) => {
    const components = props.components ?? {};

    if (props.node.rowPinned) {
        return <EmptyRenderer {...props} />;
    }
    return <CellRoot {...props}>
        <CellThemeAdapter theme={props.theme}>
            <CellContainer components={components.container}>
                <RecordLockIcon components={components.lockIcon} />
            </CellContainer>
        </CellThemeAdapter>
    </CellRoot>;
};
