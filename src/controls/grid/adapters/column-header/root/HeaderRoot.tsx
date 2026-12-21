import { useLayoutEffect, useMemo } from "react";
import { Column } from "ag-grid-community";
import { useEventEmitter } from "@core/hooks/useEventEmitter";
import { useRerender } from "@core";
import { ITheme, ThemeContext } from "@theme";
import { useGrid } from "../../../useGridService";
import { IColumnHeadersEvents } from "./ColumnHeaders";
import { GridColumnHeaderContext, GridColumnHeaderRevisionContext } from "./context";
import { IHeaderContainerComponents } from "../../../ui/column-header/container";
import { GridUi } from "../../../ui";

/** What a column header is drawn from, of everything AG Grid hands a header component. */
export interface IColumnHeaderParams {
    /** The column AG Grid is drawing, read for its definition. */
    column: Column;
    /** The element AG Grid draws the header in. */
    eGridHeader?: HTMLElement;
}

/** The replaceable pieces of the element a column header is drawn in. */
export interface IHeaderRootComponents {
    /** The element the header's content is drawn in. */
    container?: Partial<IHeaderContainerComponents>;
}

export interface IHeaderRootProps extends IColumnHeaderParams {
    /** The seed the header's theme is generated from, in place of the grid's own. */
    theme?: ITheme;
    components?: IHeaderRootComponents;
    children?: React.ReactNode;
}

/** The element a header of this grid is drawn in: everything inside it belongs to one column. */
export const HeaderRoot = (props: IHeaderRootProps) => {
    const components = props.components ?? {};
    const headers = useGrid().columns.headers;
    const header = useMemo(
        () => headers.createHeader({ column: props.column, element: props.eGridHeader }),
        [headers, props.column, props.eGridHeader]);
    const { rerender: redraw, revision } = useRerender();
    //set before it is asked for, here and anywhere else the header's theme is read this render
    header.getTheme().setSeed(props.theme);
    const theme = header.getTheme().get();
    const element = header.getElement();

    useEventEmitter<IColumnHeadersEvents>(headers.events, 'onRenderRequested', redraw);

    //the colours go on AG Grid's own element
    useLayoutEffect(() => {
        if (!element) {
            return;
        }
        element.style.backgroundColor = theme.semanticColors.bodyBackground;
        element.style.color = theme.semanticColors.bodyText;
    }, [element, theme]);

    return <GridColumnHeaderContext.Provider value={header}>
        <GridColumnHeaderRevisionContext.Provider value={revision}>
            <ThemeContext theme={theme}>
                <GridUi.ColumnHeader.Container components={components.container}>{props.children}</GridUi.ColumnHeader.Container>
            </ThemeContext>
        </GridColumnHeaderRevisionContext.Provider>
    </GridColumnHeaderContext.Provider>;
};
