import { IColumn } from "@talxis/client-libraries";
import type { IUiCommand } from "@ui";
import type { IDatasetControlUiEditColumnsColumnComponents } from "./column";

/** A column in the list, with what it offers to do. */
export interface IEditColumnsListColumn {
    /** The column itself. */
    column: IColumn;
    /** What the list shows for it. */
    text: string;
    /** Remove, by default; an override adds its own next to it. */
    commands: IUiCommand[];
}

/** What the column list is handed. */
export interface IDatasetControlUiEditColumnsColumnListRenderProps {
    className: string;
    rootRef: React.RefObject<HTMLDivElement>;
    children: React.ReactNode;
}

/** The replaceable pieces of the column list. */
export interface IDatasetControlUiEditColumnsColumnListComponents {
    /** What the columns are drawn in, and what is scrolled to a column. */
    onRender: (props: IDatasetControlUiEditColumnsColumnListRenderProps) => JSX.Element | null;
    /** Each draggable column. */
    column?: Partial<IDatasetControlUiEditColumnsColumnComponents>;
}

/** The defaults for {@link IDatasetControlUiEditColumnsColumnListComponents}. */
export const DatasetControlUiEditColumnsColumnListComponents: IDatasetControlUiEditColumnsColumnListComponents = {
    onRender: props => <div ref={props.rootRef} className={props.className}>{props.children}</div>,
};
