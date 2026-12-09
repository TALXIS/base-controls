import { ICellRendererParams } from "ag-grid-community";
import { IRecord } from "@talxis/client-libraries";
import { ITheme } from "@theme";
import { IAlignment } from "@core";
import { IGridValueRenderer } from "../../../../adapters/value-renderer";
import { CellField } from "../../../../adapters/cell/field/CellField";
import { CellRoot } from "../../../../adapters/cell/root/CellRoot";
import { CellThemeAdapter } from "../../../../adapters/cell/theme/CellThemeAdapter";
import { CellContainer } from "../../../../adapters/cell/container/CellContainer";
import { CellLoading } from "../../../../adapters/cell/loading/CellLoading";
import { CellControl } from "../../../../adapters/cell/control/CellControl";
import { ColumnControl } from "../../../../adapters/cell/column-control/ColumnControl";
import { CellCommands } from "../../../../adapters/cell/commands/CellCommands";
import { useGridModule } from "../../../../useGridModule";
import { IAggregateCellComponents } from "./components";

//a total reads from the right whichever way the column it totals reads
const RIGHT_ALIGNED: { raw: IAlignment } = { raw: 'right' };

export interface IAggregateCellProps extends ICellRendererParams<IRecord> {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: IAggregateCellComponents;
}

/** What a column that totals something draws in a group's row: what that group adds up to. */
export const AggregateCell = (props: IAggregateCellProps) => {
    //the aggregation module is loaded wherever this cell draws
    const aggregation = useGridModule('aggregation');
    const components = { ...aggregation.components.aggregateCell, ...props.components };
    const onRenderControl = components.columnControl?.onRender ?? ((controlProps, defaultRender) => defaultRender(controlProps));
    //the selector draws this only for a group row, so the record is there
    const record = props.data!;

    const onRenderRightAligned = (controlProps: IGridValueRenderer, defaultRender: (props: IGridValueRenderer) => JSX.Element | null) => {
        return onRenderControl({ ...controlProps, parameters: { ...controlProps.parameters, ColumnAlignment: RIGHT_ALIGNED } }, defaultRender);
    };

    return <CellField record={record} name={aggregation.getAggregateValueColumnName(record, props.colDef!.colId!)}>
        <CellRoot {...props}>
            <CellThemeAdapter theme={props.theme}>
                <CellContainer components={components.container}>
                    <CellLoading components={components.loading}>
                        <CellControl components={components.control}>
                            <ColumnControl components={{ onRender: onRenderRightAligned }} />
                        </CellControl>
                        <CellCommands components={components.commands} />
                    </CellLoading>
                </CellContainer>
            </CellThemeAdapter>
        </CellRoot>
    </CellField>;
};
