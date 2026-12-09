import type { IUiCommand } from "@ui";
import { ColumnBox } from "./box";
import { ColumnText } from "./text";
import { ColumnCommands } from "./commands";

/** What a draggable column is handed. */
export interface IListColumnRenderProps {
    className: string;
    columnName: string;
    /** The element dragged. */
    rootRef: (element: HTMLElement | null) => void;
    /** Where the drag has moved it. */
    style: React.CSSProperties;
    /** What makes the element draggable, spread onto it. */
    dragProps: React.HTMLAttributes<HTMLElement>;
    children: React.ReactNode;
}

/** What a column's name is handed. */
export interface IColumnTextRenderProps {
    className: string;
    text: string;
}

/** What a column's commands are handed. */
export interface IColumnCommandsRenderProps {
    className: string;
    commands: IUiCommand[];
}

/** The replaceable pieces of a column in the list. */
export interface IListColumnComponents {
    /** Defaults to `DatasetControl.Ui.EditColumns.ColumnList.Column.Box`. */
    onRender: (props: IListColumnRenderProps) => JSX.Element | null;
    /** Defaults to `DatasetControl.Ui.EditColumns.ColumnList.Column.Text`. */
    onRenderText: (props: IColumnTextRenderProps) => JSX.Element | null;
    /** Defaults to `DatasetControl.Ui.EditColumns.ColumnList.Column.Commands`. */
    onRenderCommands: (props: IColumnCommandsRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IListColumnComponents}. */
export const ListColumnComponents: IListColumnComponents = {
    onRender: props => <ColumnBox {...props} />,
    onRenderText: props => <ColumnText {...props} />,
    onRenderCommands: props => <ColumnCommands {...props} />,
};
