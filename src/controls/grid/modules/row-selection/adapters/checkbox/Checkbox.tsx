import { useGridCell } from "../../../../adapters/cell/root/context";
import { useGridModule } from "../../../../useGridModule";
import { ICheckboxComponents } from "../../ui/checkbox";
import { RowSelectionUi } from "../../ui";

export interface ICheckboxProps {
    components?: Partial<ICheckboxComponents>;
}

/** The checkbox that selects the cell's record. */
export const Checkbox = (props: ICheckboxProps) => {
    const cell = useGridCell();
    const selection = useGridModule('rowSelection');
    const record = cell.getRecord();

    return <RowSelectionUi.Checkbox
        state={selection.getRecordSelectionState(cell.getNode()!)}
        disabled={selection.isRecordSelectionDisabled(record)}
        onToggle={() => selection.toggleRecord(record)}
        components={props.components} />;
};
