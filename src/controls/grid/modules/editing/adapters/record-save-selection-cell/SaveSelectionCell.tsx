import { ICellRendererParams } from "ag-grid-community";
import { IRecord } from "@talxis/client-libraries";
import { ITheme } from "@theme";
import { CellRoot } from "../../../../adapters/cell/root/CellRoot";
import { CellThemeAdapter } from "../../../../adapters/cell/theme/CellThemeAdapter";
import { CellContainer } from "../../../../adapters/cell/container/CellContainer";
import { EmptyRenderer } from "../../../../adapters/cell/empty-renderer/EmptyRenderer";
import { Checkbox } from "../../../row-selection/adapters/checkbox/Checkbox";
import type { ICheckboxComponents } from "../../../row-selection/ui/checkbox";
import { RecordSaveIndicator } from "../record-save-indicator/RecordSaveIndicator";
import type { IRecordSaveIndicatorComponents } from "../record-save-indicator/components";

/** The replaceable pieces of a row's checkbox cell that also reports its save. */
export interface ISaveSelectionCellComponents extends IRecordSaveIndicatorComponents {
    checkbox?: Partial<ICheckboxComponents>;
}

export interface ISaveSelectionCellProps extends ICellRendererParams<IRecord> {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: ISaveSelectionCellComponents;
}

/** The row's checkbox, or the status of its last save. */
export const SaveSelectionCell = (props: ISaveSelectionCellProps) => {
    const components = props.components ?? {};

    if (props.node.rowPinned) {
        return <EmptyRenderer {...props} />;
    }
    return <CellRoot {...props}>
        <CellThemeAdapter theme={props.theme}>
            <CellContainer components={components.container}>
                <RecordSaveIndicator components={components}>
                    <Checkbox components={components.checkbox} />
                </RecordSaveIndicator>
            </CellContainer>
        </CellThemeAdapter>
    </CellRoot>;
};
