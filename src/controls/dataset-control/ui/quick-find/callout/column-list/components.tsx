import { ListDescription } from "./description";
import { ListColumn } from "./column";

/** What the sentence above the columns is handed. */
export interface IListDescriptionRenderProps {
    className: string;
    start: string;
    /** The operator between the columns, drawn bold. */
    operator: string;
    end: string;
}

/** What one column a search matches on is handed. */
export interface IListColumnRenderProps {
    className: string;
    /** The column's display name. */
    text: string;
    columnName: string;
}

/** The replaceable pieces of the columns the quick find searches. */
export interface IColumnListComponents {
    /** The box holding the sentence and the columns. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The sentence; defaults to `DatasetControl.Ui.QuickFind.Callout.ColumnList.Description`. */
    onRenderDescription: (props: IListDescriptionRenderProps) => JSX.Element | null;
    /** One column; defaults to `DatasetControl.Ui.QuickFind.Callout.ColumnList.Column`. */
    onRenderColumn: (props: IListColumnRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IColumnListComponents}. */
export const ColumnListComponents: IColumnListComponents = {
    onRender: props => <div {...props} />,
    onRenderDescription: props => <ListDescription {...props} />,
    onRenderColumn: props => <ListColumn {...props} />,
};
