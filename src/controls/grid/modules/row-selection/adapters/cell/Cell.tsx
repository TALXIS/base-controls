import { ICellRendererParams } from "ag-grid-community";
import { IRecord } from "@talxis/client-libraries";
import { ITheme } from "@theme";
import { CellRoot } from "../../../../adapters/cell/root/CellRoot";
import { EmptyRenderer } from "../../../../adapters/cell/empty-renderer/EmptyRenderer";
import { Checkbox } from "../checkbox/Checkbox";
import { ICellComponents } from "./components";

export interface ICellProps extends ICellRendererParams<IRecord> {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: ICellComponents;
}

/** The row's checkbox. */
export const Cell = (props: ICellProps) => {
    const components = props.components ?? {};

    //a pinned row is no record to select
    if (props.node.rowPinned) {
        return <EmptyRenderer {...props} />;
    }
    return <CellRoot {...props} components={components}>
        <Checkbox components={components.checkbox} />
    </CellRoot>;
};
