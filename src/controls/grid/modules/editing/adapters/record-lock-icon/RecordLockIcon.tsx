import { useMemo } from "react";
import { useLabels } from "@labels";
import { useGridService } from "../../../../useGridService";
import { GRID_LABELS } from "../../../../labels";
import { useGridCell } from "../../../../adapters/cell/root/context";
import { ILockIconComponents } from "../../../../ui/cell/lock-icon";
import { getRecordLockIconStyles } from "./styles";
import { GridUi } from "../../../../ui";

export interface IRecordLockIconProps {
    components?: Partial<ILockIconComponents>;
}

/** The lock drawn for a record locked as a whole, or nothing. */
export const RecordLockIcon = (props: IRecordLockIconProps) => {
    const cell = useGridCell();
    const locks = useGridService('grid').modules.find('editing')?.locks;
    const labels = useLabels(GRID_LABELS);
    const styles = useMemo(() => getRecordLockIconStyles(), []);

    if (!locks?.isRowLocked(cell.getRecord())) {
        return null;
    }
    return <GridUi.Cell.LockIcon className={styles.icon} message={labels.get('grid.recordLocked')} components={props.components} />;
};
