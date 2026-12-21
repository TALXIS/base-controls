import { useContext, useEffect, useLayoutEffect, useMemo } from "react";
import { ICellRendererParams } from "ag-grid-community";
import { IRecordEvents } from "@talxis/client-libraries";
import { useEventEmitter } from "@core/hooks/useEventEmitter";
import { useRerender } from "@core";
import { ITheme, ThemeContext } from "@theme";
import { useGrid } from "../../../useGridService";
import { ICellEvents } from "./Cell";
import type { IGridEditedCell, IEditingEvents } from "../../../modules/editing/Editing";
import { GridCellContext, GridCellRevisionContext } from "./context";
import { useGridField } from "../field/context";
import { ResizeGrip } from "../resize-grip/ResizeGrip";
import { hasResizeGrip } from "../resize-grip/hasResizeGrip";
import { ICellContainerComponents } from "../../../ui/cell/container";
import { IResizeGripComponents } from "../../../ui/cell/resize-grip";
import { GridUi } from "../../../ui";

//`useEventEmitter` keys its subscription on the array it is given
const RECORD_EVENTS: (keyof IRecordEvents)[] = ['onFieldValueChanged', 'onAfterSaved'];

/** The replaceable pieces of the element a cell is drawn in. */
export interface ICellRootComponents {
    /** The element the cell's content is drawn in. */
    container?: Partial<ICellContainerComponents>;
    /** What a row is dragged taller by. */
    resizeGrip?: Partial<IResizeGripComponents>;
}

export interface ICellRootProps extends ICellRendererParams {
    /** Whether the cell's control takes input instead of showing the value. */
    takesInput?: boolean;
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: ICellRootComponents;
    children?: React.ReactNode;
}

/** The element a cell of this grid is drawn in: everything inside it belongs to one `Cell`. */
export const CellRoot = (props: ICellRootProps) => {
    const { data: record, children } = props;
    const components = props.components ?? {};
    const cells = useGrid().cells;
    const parentCell = useContext(GridCellContext);
    const field = useGridField();
    const colDef = props.colDef!;
    const takesInput = !!props.takesInput;
    const cell = useMemo(() => cells.createCell({ record: record, colDef: colDef, node: props.node, takesInput: takesInput, element: props.eGridCell, field: field }),[cells, record, colDef, props.node, takesInput, props.eGridCell, field]);
    const { rerender: redraw, revision } = useRerender();
    const editing = useGrid().modules.find('editing');
    const isThisCell = (editedCell: IGridEditedCell | undefined) => editedCell?.recordId === record.getRecordId() && editedCell?.columnName === colDef.colId;
    //set before it is asked for, here and anywhere else the cell's theme is read this render
    cell.getTheme().setSeed(props.theme);
    const theme = cell.getTheme().get();
    const element = cell.getElement();
    //the pinned total row is not resized
    const isResizable = hasResizeGrip(colDef) && !props.node.rowPinned;

    //any field can decide what another cell of the row draws
    useEventEmitter<IRecordEvents>(record, RECORD_EVENTS, () => {
        redraw();
    });

    useEventEmitter<ICellEvents>(cell.events, 'onRenderRequested', redraw);

    //whether a cell is edited decides what it draws
    useEventEmitter<IEditingEvents>(editing?.events, 'onEditedCellChanged', (previous, next) => {
        if (isThisCell(previous) || isThisCell(next)) {
            redraw();
        }
    });

    useLayoutEffect(() => {
        cells.addCell(cell);
        return () => cells.removeCell(cell);
    }, [cells, cell]);

    //AG Grid moves a row it sorts without rendering it again, and the stripe follows the row's index
    useEffect(() => {
        const node = cell.getNode();
        if (!node) return;
        node.addEventListener('rowIndexChanged', redraw);
        return () => node.removeEventListener('rowIndexChanged', redraw);
    }, [cell]);

    //the colours go on AG Grid's own element
    useLayoutEffect(() => {
        if (!element) {
            return;
        }
        element.style.backgroundColor = theme.semanticColors.bodyBackground;
        element.style.color = theme.semanticColors.bodyText;
    }, [element, theme]);

    //a cell inside a cell is two cells for one column of one record
    if (parentCell) {
        throw new Error('Grid.Cell.Root cannot be drawn inside another one: Grid.Cell.Renderer and the module cells already draw their own.');
    }

    const container = <GridUi.Cell.Container components={components.container}>{children}</GridUi.Cell.Container>;

    return <GridCellContext.Provider value={cell}>
        <GridCellRevisionContext.Provider value={revision}>
            <ThemeContext theme={theme}>
                {isResizable ? <ResizeGrip components={components.resizeGrip}>{container}</ResizeGrip> : container}
            </ThemeContext>
        </GridCellRevisionContext.Provider>
    </GridCellContext.Provider>;
};
