import { useGridService } from "../../../useGridService";
import { useLabels } from "@labels";
import { GRID_LABELS } from "../../../labels";
import { useGridCell } from "../root/context";
import { ILockIconComponents } from "../../../ui/cell/lock-icon";
import { GridUi } from "../../../ui";

export interface ILockIconProps {
    components?: Partial<ILockIconComponents>;
}

/** What says a cell is locked for its record, where its column is not. */
export const LockIcon = (props: ILockIconProps) => {
    const cell = useGridCell();
    const locks = useGridService('grid').modules.find('editing')?.locks;
    const labels = useLabels(GRID_LABELS);

    //a locked column is marked in its header, a locked record by its muted row
    if (locks?.getCellLockLevel(cell.getRecord(), cell.getColumnName()) !== 'cell') {
        return null;
    }
    return <GridUi.Cell.LockIcon message={labels.get('grid.valueLocked')} alignment={cell.getAlignment()} components={props.components} />;
};
