import { useGridCell } from "../../../../adapters/cell/root/context";
import { useGridField } from "../../../../adapters/cell/field";
import { useGridModule } from "../../../../useGridModule";
import { ITotalValueComponents } from "../../ui/total-value";
import { AggregationUi } from "../../ui";

export interface ITotalValueProps {
    components?: Partial<ITotalValueComponents>;
}

/** What the cell's column adds up to, and what that total is called. */
export const TotalValue = (props: ITotalValueProps) => {
    const cell = useGridCell();
    const field = useGridField();
    //the aggregation module is loaded wherever this cell draws
    const aggregation = useGridModule('aggregation');

    return <AggregationUi.TotalValue
        label={aggregation.getTotalLabel(cell.getColumnName())}
        value={field?.getFormattedValue() ?? undefined}
        components={props.components} />;
};
