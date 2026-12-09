import { useGridCell } from "../../../../adapters/cell/root/context";
import { useGridModule } from "../../../../useGridModule";
import { ICountComponents } from "../../ui/count";
import { GroupingUi } from "../../ui";

export interface ICountProps {
    components?: Partial<ICountComponents>;
}

/** How many records the group holds, after what it is grouped by. */
export const Count = (props: ICountProps) => {
    const cell = useGridCell();
    //the grouping module is loaded wherever this cell draws
    const grouping = useGridModule('grouping');
    const count = grouping.getGroupedCount(cell.getRecord(), cell.getColumnName());

    if (count === undefined) {
        return null;
    }
    return <GroupingUi.Count count={count} alignment={cell.getAlignment()} components={props.components} />;
};
