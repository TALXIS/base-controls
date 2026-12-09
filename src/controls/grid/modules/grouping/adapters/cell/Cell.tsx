import { useEffect } from "react";
import { ICellRendererParams } from "ag-grid-community";
import { IRecord } from "@talxis/client-libraries";
import { useRerender } from "@core";
import { ITheme } from "@theme";
import { CellField } from "../../../../adapters/cell/field/CellField";
import { CellRoot } from "../../../../adapters/cell/root/CellRoot";
import { CellThemeAdapter } from "../../../../adapters/cell/theme/CellThemeAdapter";
import { CellContainer } from "../../../../adapters/cell/container/CellContainer";
import { CellLoading } from "../../../../adapters/cell/loading/CellLoading";
import { CellControl } from "../../../../adapters/cell/control/CellControl";
import { ColumnControl } from "../../../../adapters/cell/column-control/ColumnControl";
import { CellCommands } from "../../../../adapters/cell/commands/CellCommands";
import { useGridModule } from "../../../../useGridModule";
import { Count } from "../count/Count";
import { useLabels } from "@labels";
import { GRID_GROUPING_LABELS } from "../../labels";
import { ICellComponents } from "./components";
import { GroupingUi } from "../../ui";

export interface ICellProps extends ICellRendererParams<IRecord> {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: ICellComponents;
}

/** What a group row draws in its grouped column: its value and its chevron. */
export const Cell = (props: ICellProps) => {
    //the grouping module is loaded wherever this cell draws
    const grouping = useGridModule('grouping');
    const node = props.node;
    const { rerender } = useRerender();
    const components = { ...grouping.components.groupCell, ...props.components };
    const labels = useLabels(GRID_GROUPING_LABELS);

    useEffect(() => {
        node.addEventListener('expandedChanged', rerender);
        return () => node.removeEventListener('expandedChanged', rerender);
    }, [node]);

    //the selector draws this only for a group row, so the record is there
    const record = props.data!;
    //only the level's own column opens the row
    const isExpandable = grouping.isColumnExpandable(record, props.colDef!.colId!);

    return <CellField record={record} name={grouping.getGroupedValueColumnName(record, props.colDef!.colId!)}>
        <CellRoot {...props}>
            <CellThemeAdapter theme={props.theme}>
                <CellContainer components={components.container}>
                    <CellLoading components={components.loading}>
                        {isExpandable && <GroupingUi.Toggle isExpanded={!!node.expanded} expandText={labels.get('gridGrouping.expand')} collapseText={labels.get('gridGrouping.collapse')} onToggle={() => grouping.toggleGroup(node)} components={components.toggle} />}
                        <CellControl components={components.control}>
                            <ColumnControl components={components.columnControl} />
                        </CellControl>
                        {isExpandable && <Count components={components.count} />}
                        <CellCommands components={components.commands} />
                    </CellLoading>
                </CellContainer>
            </CellThemeAdapter>
        </CellRoot>
    </CellField>;
};
