import { ICellRendererParams } from "ag-grid-community";
import { ITheme } from "@theme";
import { CellRoot } from "../../../../adapters/cell/root/CellRoot";
import { EmptyRenderer } from "../../../../adapters/cell/empty-renderer/EmptyRenderer";
import { RecordSaveIndicator } from "../record-save-indicator/RecordSaveIndicator";
import { IRecordSaveIndicatorComponents } from "../record-save-indicator/components";

export interface ISaveIndicatorCellProps extends ICellRendererParams {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: IRecordSaveIndicatorComponents;
}

/** The cell a row reports its save in, on a grid with no checkbox column. */
export const SaveIndicatorCell = (props: ISaveIndicatorCellProps) => {
    const components = props.components ?? {};

    //a pinned row has no save of its own to report
    if (props.node.rowPinned) {
        return <EmptyRenderer {...props} />;
    }
    return <CellRoot {...props} components={components}>
        <RecordSaveIndicator components={components} />
    </CellRoot>;
};
