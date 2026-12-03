import { Text } from "@fluentui/react";

/** What the sentence above the columns is handed. */
export interface IDatasetControlUiQuickFindColumnListDescriptionRenderProps {
    className: string;
    start: string;
    /** The operator between the columns, drawn bold. */
    operator: string;
    end: string;
}

/** What one column a search matches on is handed. */
export interface IDatasetControlUiQuickFindColumnRenderProps {
    className: string;
    /** The column's display name. */
    text: string;
    columnName: string;
}

/** The replaceable pieces of the columns the quick find searches. */
export interface IDatasetControlUiQuickFindColumnListComponents {
    /** The box holding the sentence and the columns. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The sentence above the columns. */
    onRenderDescription: (props: IDatasetControlUiQuickFindColumnListDescriptionRenderProps) => JSX.Element | null;
    /** One column a search matches on. */
    onRenderColumn: (props: IDatasetControlUiQuickFindColumnRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IDatasetControlUiQuickFindColumnListComponents}. */
export const DatasetControlUiQuickFindColumnListComponents: IDatasetControlUiQuickFindColumnListComponents = {
    onRender: props => <div {...props} />,
    onRenderDescription: props => <Text className={props.className}>{props.start} <strong>{props.operator}</strong> {props.end}</Text>,
    onRenderColumn: props => <Text className={props.className}>{props.text}</Text>,
};
