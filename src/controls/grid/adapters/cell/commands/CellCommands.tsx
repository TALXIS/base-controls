import { useRef } from "react";
import { useRerender } from "@core";
import { useEventEmitter } from "@core/hooks/useEventEmitter";
import { IRowsEvents } from "../../row/Rows";
import { useGridService } from "../../../useGridService";
import { useGridCell } from "../root/context";
import { ICellCommandsComponents } from "../../../ui/cell/commands";
import { GridUi } from "../../../ui";

export interface ICellCommandsProps {
    components?: Partial<ICellCommandsComponents>;
}

/** A cell's commands, drawn while its row is highlighted. */
export const CellCommands = (props: ICellCommandsProps) => {
    const cell = useGridCell();
    const rows = useGridService('rows');
    const { rerender } = useRerender();
    const isHighlighted = rows.isHighlighted(cell.getRecord());
    //what this cell last drew from.
    const wasHighlighted = useRef(isHighlighted);
    wasHighlighted.current = isHighlighted;

    useEventEmitter<IRowsEvents>(rows.events, 'onHighlightedRowsChanged', () => {
        if (rows.isHighlighted(cell.getRecord()) !== wasHighlighted.current) {
            rerender();
        }
    });

    if (!isHighlighted) {
        return null;
    }

    const { commands, overflowCommands } = cell.getCommands();

    return <GridUi.Cell.Commands commands={commands} overflowCommands={overflowCommands} alignment={cell.getAlignment()} components={props.components} />;
};
